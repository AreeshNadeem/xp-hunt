import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import RetroTV from '../components/RetroTV';
import PixelButton from '../components/PixelButton';
import Footer from '../components/Footer';
import { QUESTS } from '../data/quests';
import type { Quest } from '../types';
import { useAuthStore } from '../store/useAuthStore';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Link } from 'react-router-dom';

type SubmitState = 'idle' | 'verifying' | 'verified' | 'rejected' | 'error';

export default function Submit() {
  const { user, isGuest, activeQuests, completeQuest } = useAuthStore();
  const [acceptedQuests, setAcceptedQuests] = useState<Quest[]>([]);
  const [selectedQuestId, setSelectedQuestId] = useState('');
  const [note, setNote] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [state, setState] = useState<SubmitState>('idle');
  const [aiResponseReason, setAiResponseReason] = useState('');
  const [earnedXp, setEarnedXp] = useState(0);

  // Sync accepted quests
  useEffect(() => {
    // Merge standard and custom approved quests
    const cachedApproved = localStorage.getItem('xp_hunt_custom_quests');
    const approvedQuests: Quest[] = cachedApproved ? JSON.parse(cachedApproved) : [];
    const all = [...QUESTS];
    approvedQuests.forEach((q) => {
      if (!all.some((m) => m.id === q.id)) {
        all.push(q);
      }
    });

    // Filter only those which are accepted
    const filtered = all.filter((q) => activeQuests[q.id] === 'accepted');
    setAcceptedQuests(filtered);

    if (filtered.length > 0 && !selectedQuestId) {
      setSelectedQuestId(filtered[0].id);
    }
  }, [activeQuests, selectedQuestId]);

  const currentQuest = acceptedQuests.find((q) => q.id === selectedQuestId) || acceptedQuests[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      setPhotoName(file.name);
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!currentQuest) return;

    setState('verifying');
    setEarnedXp(currentQuest.xp);

    if (isSupabaseConfigured && user) {
      try {
        // 1. Upload photo to Supabase storage
        const fileExt = photoFile?.name.split('.').pop() || 'jpg';
        const fileName = `${user.id}/${currentQuest.id}-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('quest-proof-photos')
          .upload(fileName, photoFile!);

        if (uploadError) throw uploadError;

        // 2. Create quest submission in db
        const { data: record, error: recordError } = await supabase
          .from('quest_submissions')
          .insert({
            quest_id: currentQuest.id,
            user_id: user.id,
            status: 'verifying',
            photo_storage_path: fileName,
            note: note,
          })
          .select()
          .single();

        if (recordError) throw recordError;

        // 3. Trigger the verify-quest edge function
        const { data: verifyResult, error: verifyError } = await supabase.functions.invoke(
          'verify-quest',
          {
            body: { submissionId: record.id },
          }
        );

        if (verifyError || !verifyResult) {
          throw new Error(verifyError?.message || 'Edge function verification failed');
        }

        const isVerified = verifyResult.verified;
        setAiResponseReason(verifyResult.reason || '');

        if (isVerified) {
          await completeQuest(currentQuest.id, 'verified', currentQuest.xp);
          setState('verified');
        } else {
          await completeQuest(currentQuest.id, 'rejected', 0);
          setState('rejected');
        }
      } catch (err: any) {
        console.error('Error during live verification:', err);
        setState('error');
      }
    } else {
      // Mock flow simulation (simulating Claude Vision AI analysis)
      setTimeout(async () => {
        // Just mock verify success
        const reasons = [
          'Excellent shot! The details clearly demonstrate completion of the objective.',
          'Visual matching confirms successful task resolution.',
          'AI checker verified matching location parameters.',
        ];
        const selectedReason = reasons[Math.floor(Math.random() * reasons.length)];
        
        setAiResponseReason(selectedReason);
        await completeQuest(currentQuest.id, 'verified', currentQuest.xp);
        setState('verified');
      }, 2500);
    }
  }

  function reset() {
    setState('idle');
    setNote('');
    setPhotoFile(null);
    setPhotoName(null);
    setAiResponseReason('');
    setSelectedQuestId('');
  }

  if (!user && !isGuest) {
    return (
      <div className="min-h-screen flex flex-col bg-sky">
        <Navbar />
        <main className="flex-1 bg-cloud px-6 py-12 flex flex-col items-center justify-center">
          <div className="pixel-border bg-white p-8 max-w-sm text-center">
            <h1 className="font-pixel text-sm text-ink mb-3 font-bold">ACCESS CONTROL</h1>
            <p className="font-body text-xs text-ink/75 mb-6">
              Please sign in or link a Guest access account to submit quest visual proofs.
            </p>
            <Link to="/">
              <PixelButton tone="blossom">Go to Sign In</PixelButton>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-sky">
      <Navbar />

      <main className="flex-1 bg-cloud px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
          <Sidebar />

          {acceptedQuests.length === 0 ? (
            <div className="flex-1 pixel-border bg-white p-8 flex flex-col items-center justify-center text-center">
              <h2 className="font-pixel text-xs text-ink mb-3">No Active Quests</h2>
              <p className="font-body text-xs text-ink/75 mb-5 max-w-sm">
                You haven&apos;t accepted any side quests yet. Head over to the quest catalog, accept a challenge, and return here to upload your verification photographic proof!
              </p>
              <Link to="/explore">
                <PixelButton tone="blossom">Browse Active Quests</PixelButton>
              </Link>
            </div>
          ) : (
            <div className="flex-1 grid md:grid-cols-[1fr_260px] gap-8">
              <div>
                <div className="mb-5">
                  <span className="pixel-border bg-lavender px-2 py-0.5 font-pixel text-[8px] text-ink uppercase mb-1">
                    📸 Verification Portal
                  </span>
                  <h1 className="font-pixel text-base text-ink">Submit Proof</h1>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
                  <label className="font-body font-bold text-sm text-ink">
                    Select Active Quest
                    <select
                      value={selectedQuestId}
                      onChange={(e) => setSelectedQuestId(e.target.value)}
                      disabled={state !== 'idle'}
                      className="pixel-border w-full mt-1.5 px-3 py-2 font-body text-sm bg-white text-ink"
                    >
                      {acceptedQuests.map((q) => (
                        <option key={q.id} value={q.id}>
                          [{q.city}] - {q.title} (+{q.xp} XP)
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="font-body font-bold text-sm text-ink">
                    Upload Quest Completion Photo
                    <div className="pixel-border w-full mt-1.5 px-3 py-3 bg-white flex items-center justify-between gap-3">
                      <span className="font-body text-sm text-ink/70 truncate">
                        {photoName ?? 'No image selected'}
                      </span>
                      <label className="pixel-border bg-lavender px-3 py-1.5 font-pixel text-[9px] text-ink cursor-pointer shrink-0">
                        Choose Image
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={state !== 'idle'}
                          onChange={handleFileChange}
                          required
                        />
                      </label>
                    </div>
                  </label>

                  <label className="font-body font-bold text-sm text-ink">
                    Your Quest Notes / Reflections
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      disabled={state !== 'idle'}
                      rows={4}
                      placeholder="Share your experience or tips with other hunters!"
                      className="pixel-border w-full mt-1.5 px-3 py-2 font-body text-sm bg-white text-ink resize-none"
                    />
                  </label>

                  {state === 'idle' && (
                    <PixelButton type="submit" tone="blossom" disabled={!photoFile}>
                      Submit for Analysis
                    </PixelButton>
                  )}
                  {['verified', 'rejected', 'error'].includes(state) && (
                    <PixelButton type="button" tone="cloud" onClick={reset}>
                      Submit Proof for Another Quest
                    </PixelButton>
                  )}
                </form>
              </div>

              {/* AI Status display CRT Retro TV */}
              <div className="md:pt-9">
                <RetroTV>
                  {state === 'idle' && (
                    <p className="font-pixel text-[10px] text-cloud leading-relaxed text-center">
                      WAITING FOR
                      <br />
                      PHOTO PROOF
                      <span className="blink-cursor" />
                    </p>
                  )}
                  {state === 'verifying' && (
                    <p className="font-pixel text-[10px] text-cloud leading-relaxed text-center">
                      CLAUDE AI
                      <br />
                      ANALYZING...
                      <span className="blink-cursor" />
                    </p>
                  )}
                  {state === 'verified' && (
                    <div className="text-center p-1">
                      <p className="font-pixel text-[10.5px] text-leaf leading-relaxed font-bold">
                        VERIFIED!
                      </p>
                      <p className="font-pixel text-xs text-marigold mt-2">+{earnedXp} XP</p>
                      <p className="font-body text-[10px] text-cloud-deep leading-snug mt-3">
                        "{aiResponseReason}"
                      </p>
                    </div>
                  )}
                  {state === 'rejected' && (
                    <div className="text-center p-1">
                      <p className="font-pixel text-[10px] text-blossom-deep leading-relaxed font-bold">
                        REJECTED
                      </p>
                      <p className="font-body text-[10px] text-blossom leading-snug mt-3">
                        The visual match failed. Make sure your photo conforms to requirements.
                      </p>
                    </div>
                  )}
                  {state === 'error' && (
                    <div className="text-center p-1">
                      <p className="font-pixel text-[9px] text-blossom leading-relaxed">
                        API ERROR
                      </p>
                      <p className="font-body text-[9.5px] text-cloud-deep mt-2 leading-tight">
                        Check your Supabase service credentials & edge keys.
                      </p>
                    </div>
                  )}
                </RetroTV>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
