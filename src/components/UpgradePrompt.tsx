'use client';

import { Lock, Sparkles, Zap, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface UpgradePromptProps {
  message?: string;
  primaryAction?: string;
  secondaryMessage?: string;
  features?: string[];
  blur?: boolean;
  variant?: 'overlay' | 'card' | 'banner';
}

export default function UpgradePrompt({
  message = 'Login to unlock this premium content',
  primaryAction = 'Login to Continue',
  secondaryMessage = 'Create a free account to access all features',
  features = [
    'Track your progress across topics',
    'Compete on global leaderboards',
    'Get personalized recommendations',
    'Access mock interview feedback'
  ],
  blur = true,
  variant = 'overlay'
}: UpgradePromptProps) {
  const router = useRouter();

  if (variant === 'banner') {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-linear-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 border border-purple-500/20 rounded-2xl p-6 mb-6"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center shrink-0">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">{message}</h3>
            <p className="text-sm text-muted-foreground mb-4">{secondaryMessage}</p>
            <button
              onClick={() => router.push('/login')}
              className="px-6 py-2 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              {primaryAction}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === 'card') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card border border-border rounded-2xl p-8 text-center max-w-md mx-auto"
      >
        <div className="w-16 h-16 rounded-full bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
          <Lock className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold mb-2">{message}</h3>
        <p className="text-muted-foreground mb-6">{secondaryMessage}</p>
        
        <div className="space-y-3 mb-6 text-left">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-3 h-3 text-purple-500" />
              </div>
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => router.push('/login')}
          className="w-full px-6 py-3 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
        >
          {primaryAction}
        </button>
      </motion.div>
    );
  }

  // Default: overlay variant
  return (
    <div className="relative">
      {/* Backdrop blur overlay */}
      {blur && (
        <div className="absolute inset-0 backdrop-blur-md bg-background/80 rounded-2xl z-10" />
      )}
      
      {/* Lock prompt */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute inset-0 z-20 flex items-center justify-center p-6"
      >
        <div className="bg-card border-2 border-purple-500/30 rounded-2xl p-8 max-w-md w-full shadow-2xl">
          {/* Animated lock icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="relative mx-auto mb-6 w-20 h-20"
          >
            <div className="absolute inset-0 bg-linear-to-br from-purple-500 to-pink-500 rounded-full animate-pulse opacity-20" />
            <div className="relative w-full h-full bg-linear-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Lock className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          {/* Content */}
          <h3 className="text-2xl font-bold text-center mb-2">{message}</h3>
          <p className="text-center text-muted-foreground mb-6">{secondaryMessage}</p>

          {/* Features grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { icon: Sparkles, text: 'Track Progress' },
              { icon: TrendingUp, text: 'Leaderboards' },
              { icon: Zap, text: 'Mock Interviews' },
              { icon: Sparkles, text: 'Personalized' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-2 text-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-purple-500" />
                </div>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA button */}
          <button
            onClick={() => router.push('/login')}
            className="w-full px-6 py-3 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
          >
            {primaryAction}
          </button>

          {/* Fine print */}
          <p className="text-xs text-center text-muted-foreground mt-4">
            100% Free • No credit card required
          </p>
        </div>
      </motion.div>
    </div>
  );
}
