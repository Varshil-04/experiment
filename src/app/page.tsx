'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [hearts, setHearts] = useState<Array<{ id: number; left: string; delay: string }>>([]);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Create floating hearts
    const heartElements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
    }));
    setHearts(heartElements);
  }, []);

  const handleContinue = () => {
    setShowContent(false);
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
      setShowContent(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const handleBack = () => {
    setShowContent(false);
    setTimeout(() => {
      setCurrentStep((prev) => prev - 1);
      setShowContent(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const handleStart = () => {
    setShowContent(true);
    setCurrentStep(1);
  };

  useEffect(() => {
    if (currentStep > 0) {
      setTimeout(() => setShowContent(true), 100);
    }
  }, [currentStep]);

  const steps = [
    // Step 0: Landing
    {
      type: 'landing',
      background: null,
      content: (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-8">
              <span className="text-8xl md:text-9xl pulse inline-block">💌</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Someone Made This For You
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
              A journey through some fun memories...
            </p>
            <button
              onClick={handleStart}
              className="btn-romantic text-xl px-12 py-4"
            >
              Open It 💖
            </button>
          </div>
        </div>
      ),
    },
    // Step 1: Intro
    {
      type: 'story',
      background: '/roses.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-7xl inline-block pulse">✨</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                Remember When...
              </h2>
              <p className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed">
                There was this guy who gathered all his courage, hands probably shaking,
                heart definitely racing... just to send you a friend request?
              </p>
              <p className="text-lg md:text-xl text-gray-200 italic mb-8">
                Yeah, that was me. And somehow, you said yes. 🙈
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg">
                  ← Back
                </button>
                <button onClick={handleContinue} className="btn-romantic text-lg px-10 py-3">
                  What happened next? →
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    // Step 2: First chats
    {
      type: 'story',
      background: '/roses.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-7xl inline-block pulse">💬</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-warm">
                The Chats Started
              </h2>
              <p className="text-xl md:text-2xl text-gray-100 mb-6 leading-relaxed">
                Slowly, we started talking. Random snaps. Little conversations.
                And I was over the moon every single time you replied.
              </p>
              <p className="text-lg text-gray-200 italic mb-8">
                Little did I know, the best was yet to come... 😏
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg">
                  ← Back
                </button>
                <button onClick={handleContinue} className="btn-romantic text-lg px-10 py-3">
                  Tell me more →
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    // Step 3: The Song
    {
      type: 'story',
      background: '/roses.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-7xl inline-block pulse">🎵</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                That Song Moment
              </h2>
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-6 rounded-2xl mb-6">
                <p className="text-2xl md:text-3xl font-bold text-pink-300 mb-2">
                  &quot;Yu toh aashiq h lakhon magar sbse ucha h darja tera&quot;
                </p>
                <p className="text-lg text-gray-200">...and you mentioned my name</p>
              </div>
              <p className="text-xl md:text-2xl text-gray-100 mb-6 leading-relaxed">
                My heart literally STOPPED. That was my first real hope.
                That maybe, just maybe, this could be something special.
              </p>
              <p className="text-lg text-gray-200 italic mb-8">
                Spoiler alert: It was. ✨
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg">
                  ← Back
                </button>
                <button onClick={handleContinue} className="btn-romantic text-lg px-10 py-3">
                  Continue the story →
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    // Step 4: Garden meetups
    {
      type: 'story',
      background: '/garden.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-7xl inline-block pulse">🌳</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-warm">
                Garden Meetups
              </h2>
              <p className="text-xl md:text-2xl text-gray-100 mb-6 leading-relaxed">
                Thums Up. Chips. Your garden. Those &quot;casual&quot; hangouts that were
                definitely NOT casual for me.
              </p>
              <p className="text-lg md:text-xl text-gray-100 mb-6">
                Let&apos;s be real - the snacks were just an excuse. I was there for the conversations,
                the laughs, and just being around you.
              </p>
              <p className="text-lg text-pink-300 italic mb-8">
                Every moment felt like exactly where I was supposed to be. 💕
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg">
                  ← Back
                </button>
                <button onClick={handleContinue} className="btn-romantic text-lg px-10 py-3">
                  What&apos;s next? →
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    // Step 5: Jheel moment
    {
      type: 'story',
      background: '/lake.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-7xl inline-block pulse">💝</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                The Jheel Moment
              </h2>
              <p className="text-xl md:text-2xl text-gray-100 mb-6 leading-relaxed">
                You were going through something tough. You called me to the jheel.
                We talked. And then...
              </p>
              <p className="text-2xl md:text-3xl font-bold text-pink-300 mb-6">
                You hugged me. Properly. For the first time.
              </p>
              <p className="text-lg md:text-xl text-gray-100 mb-6">
                You might not remember it the way I do. But I&apos;m the lucky one who gets
                to keep that memory forever.
              </p>
              <p className="text-lg text-gray-200 italic mb-8">
                Some moments just stay with you, you know? 🤗
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg">
                  ← Back
                </button>
                <button onClick={handleContinue} className="btn-romantic text-lg px-10 py-3">
                  Keep going →
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    // Step 6: Pizza meetups
    {
      type: 'story',
      background: '/roses.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-7xl inline-block pulse">🍕</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-warm">
                Lapinoz Meetups
              </h2>
              <p className="text-xl md:text-2xl text-gray-100 mb-6 leading-relaxed">
                Those pizza meetups? They weren&apos;t about the food (though the pizza was good 😄).
              </p>
              <p className="text-lg md:text-xl text-gray-100 mb-6">
                They were about sitting across from you. Making you smile.
                Creating these little moments that I&apos;d replay in my head later.
              </p>
              <p className="text-lg text-pink-300 italic mb-8">
                Every hangout with you felt like the highlight of my week. 🌟
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg">
                  ← Back
                </button>
                <button onClick={handleContinue} className="btn-romantic text-lg px-10 py-3">
                  Almost there... →
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    // Step 7: Green Saree
    {
      type: 'story',
      background: '/diwali.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-7xl inline-block pulse">✨</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                Diwali Night
              </h2>
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-600/20 p-8 rounded-2xl mb-6">
                <p className="text-3xl md:text-4xl font-bold text-green-300 mb-4">
                  Green Saree. Black Blouse.
                </p>
                <p className="text-xl text-gray-100">You. Looking. ABSOLUTELY. STUNNING.</p>
              </div>
              <p className="text-xl md:text-2xl text-gray-100 mb-6 leading-relaxed">
                I literally couldn&apos;t breathe. &quot;WOWWW&quot; doesn&apos;t even begin to cover it.
                I was so proud of my taste in... well, you know. 😏
              </p>
              <p className="text-lg md:text-xl text-gray-100 mb-6">
                Still kicking myself for not going for that kiss that night...
                But hey, I later found out you wanted it too. 🙈
              </p>
              <p className="text-lg text-pink-300 italic mb-8">
                Maybe next time? 😘
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg">
                  ← Back
                </button>
                <button onClick={handleContinue} className="btn-romantic text-lg px-10 py-3">
                  One more thing... →
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    // Step 8: The Truth
    {
      type: 'story',
      background: '/roses.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-7xl inline-block pulse">🔥</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-warm">
                Here&apos;s The Truth
              </h2>
              <div className="space-y-4 mb-8">
                <p className="text-xl md:text-2xl text-pink-300 font-semibold">
                  I love every curve of your body 💕
                </p>
                <p className="text-xl md:text-2xl text-purple-300 font-semibold">
                  Your smile is my favorite view 😍
                </p>
                <p className="text-xl md:text-2xl text-yellow-300 font-semibold">
                  You&apos;re hot, cute, and everything in between 🔥
                </p>
                <p className="text-xl md:text-2xl text-pink-300 font-semibold">
                  Your lips? Haaaye... no words needed 💋
                </p>
              </div>
              <p className="text-lg md:text-xl text-gray-100 mb-6 leading-relaxed">
                I always found you hot in every outfit, but that green saree?
                Still recovering. 💚
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg">
                  ← Back
                </button>
                <button onClick={handleContinue} className="btn-romantic text-lg px-10 py-3">
                  And finally... →
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    // Step 9: Final - Casual/Funny
    {
      type: 'story',
      background: '/roses.png',
      content: (
        <div className={`min-h-screen flex items-center justify-center px-4 transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card backdrop-blur-xl">
              <div className="mb-6">
                <span className="text-8xl inline-block pulse">😄</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                Okay So Here&apos;s The Deal...
              </h2>
              <p className="text-xl md:text-2xl text-gray-100 mb-6 leading-relaxed">
                I was free, my time wasn&apos;t passing by, so I made this website. 😂
              </p>
              <p className="text-lg md:text-xl text-gray-100 mb-6">
                Don&apos;t overthink it - I&apos;m not gonna propose or ruin our
                <span className="text-pink-300 font-semibold"> achii waali friendship</span>.
                I&apos;m not that cringe, though. 🙈
              </p>
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-8 rounded-2xl mb-8">
                <p className="text-2xl md:text-3xl font-bold gradient-text-warm mb-4">
                  Just wanted to remind you of some fun memories
                </p>
                <p className="text-xl md:text-2xl text-gray-100">
                  ...and yeah, you&apos;re pretty awesome. ✨
                </p>
              </div>
              <p className="text-lg text-gray-200 mb-6">
                I can&apos;t see you sad.
                Yeah, I get jealous sometimes, but as long as you&apos;re happy and being your amazing self - I&apos;m good. 💕
              </p>
              <p className="text-2xl md:text-3xl font-bold gradient-text mb-8">
                Here&apos;s to many more memories together! 🥂
              </p>
              <div className="flex justify-center mt-8">
                <button onClick={handleBack} className="px-10 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all text-lg mb-4">
                  ← Previous Memory
                </button>
              </div>
              <p className="text-sm text-gray-300 italic">
                Made with 💖 (and a lot of free time lol)
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="animated-bg"></div>

      {/* Background Image for current step */}
      {steps[currentStep].background && (
        <div className="fixed inset-0 z-0">
          <Image
            src={steps[currentStep].background}
            alt="Background"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </div>
      )}

      {/* Floating Hearts */}
      <div className="relative z-10">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="floating-heart"
            style={{
              left: heart.left,
              animationDelay: heart.delay,
            }}
          >
            💕
          </div>
        ))}
      </div>

      {/* Current Step */}
      <div className="relative z-20">
        {steps[currentStep].content}
      </div>
    </main>
  );
}
