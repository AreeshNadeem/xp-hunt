// supabase/functions/verify-quest/index.ts
//
// NOT DEPLOYED. This is a detailed sketch of the function you'll write, not
// a working endpoint — there's no API key wired up and it isn't registered
// with a Supabase project. It exists so the shape of "photo + quest in,
// verdict + XP out" is concrete before you build it for real.
//
// Deploy with: supabase functions deploy verify-quest
// (after filling in the TODOs and setting ANTHROPIC_API_KEY as a secret)

import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface VerifyRequest {
  submissionId: string;
}

serve(async (req) => {
  const { submissionId }: VerifyRequest = await req.json();

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );

  // 1. Load the submission + the quest it's attached to.
  const { data: submission, error } = await supabase
    .from('quest_submissions')
    .select('*, quests(*)')
    .eq('id', submissionId)
    .single();

  if (error || !submission) {
    return new Response(JSON.stringify({ error: 'Submission not found' }), { status: 404 });
  }

  // 2. Get a signed URL for the uploaded proof photo so the model can see it.
  const { data: signedUrl } = await supabase.storage
    .from('quest-proof-photos')
    .createSignedUrl(submission.photo_storage_path, 60);

  if (!signedUrl) {
    return new Response(JSON.stringify({ error: 'Could not read proof photo' }), { status: 500 });
  }

  // 3. Fetch the image and ask a vision-capable model whether it plausibly
  //    completes the quest. Swap the model/endpoint for whichever provider
  //    you're using — the prompt shape is the part worth keeping.
  const imageResponse = await fetch(signedUrl.signedUrl);
  const imageBuffer = await imageResponse.arrayBuffer();
  const imageBase64 = btoa(String.fromCharCode(...new Uint8Array(imageBuffer)));

  const aiResponse = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': Deno.env.get('ANTHROPIC_API_KEY')!,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 300,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 } },
            {
              type: 'text',
              text: [
                `Quest: "${submission.quests.title}" — ${submission.quests.description}`,
                `The person's note: "${submission.note ?? '(none)'}"`,
                '',
                'Does this photo plausibly show this quest being completed?',
                'Respond with strict JSON only: {"verified": boolean, "reason": string}',
              ].join('\n'),
            },
          ],
        },
      ],
    }),
  });

  const aiData = await aiResponse.json();
  const text = aiData.content?.find((c: { type: string }) => c.type === 'text')?.text ?? '{}';

  let verdict: { verified: boolean; reason: string };
  try {
    verdict = JSON.parse(text);
  } catch {
    // TODO: decide the fallback policy — fail closed (reject) is safer than
    // fail open (auto-verify) for a leaderboard people care about.
    verdict = { verified: false, reason: 'Could not parse model response.' };
  }

  // 4. Record the verdict and award XP if verified.
  const xpAwarded = verdict.verified ? submission.quests.xp : 0;

  await supabase
    .from('quest_submissions')
    .update({
      status: verdict.verified ? 'verified' : 'rejected',
      ai_verdict: text,
      xp_awarded: xpAwarded,
      verified_at: new Date().toISOString(),
    })
    .eq('id', submissionId);

  if (verdict.verified) {
    // TODO: also bump users.total_xp and streak_days here, or do it in a
    // Postgres trigger instead so it can't drift from quest_submissions.
  }

  return new Response(JSON.stringify({ verified: verdict.verified, xpAwarded, reason: verdict.reason }), {
    headers: { 'content-type': 'application/json' },
  });
});
