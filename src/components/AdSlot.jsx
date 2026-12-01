'use client';
import { useEffect } from 'react';
import { site } from '@/config/site';

// Renders nothing until AdSense is approved and the env vars are set, so no empty boxes ship.
export default function AdSlot({ className = '' }) {
  const enabled = site.adsenseClient && site.adsenseSlot;
  useEffect(() => {
    if (!enabled) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
  }, [enabled]);
  if (!enabled) return null;
  return (
    <div className={`my-8 min-h-[280px] ${className}`} aria-label="Advertisement">
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={site.adsenseClient}
           data-ad-slot={site.adsenseSlot} data-ad-format="auto" data-full-width-responsive="true" />
    </div>
  );
}
