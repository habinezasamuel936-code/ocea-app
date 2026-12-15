import { createClient } from '@supabase/supabase-js';

function getSupabaseAdmin() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return null;
  }
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    action,
    txId,
    amount,
    mode,
    creatorHandle,
    videoId,
    payoutProvider,
    payoutDestination,
    status
  } = req.body || {};

  const supabase = getSupabaseAdmin();

  if (action === 'request_company_ad_settlement') {
    return res.status(200).json({
      authorizedFor: 'VERIFIED_COMPANY_AD_OR_ADSENSE_ONLY',
      currency: 'USD',
      settlement: {
        binance: process.env.OWNER_BINANCE_PAY || null,
        mtn: process.env.OWNER_MTN_MOMO || null,
        airtel: process.env.OWNER_AIRTEL_MONEY || null
      }
    });
  }

  if (action === 'creator_usd_payout') {
    const usdAmount = Number(amount || 0);
    if (!payoutProvider || !payoutDestination || usdAmount <= 0) {
      return res.status(400).json({ ok: false, error: 'Uzuza uburyo bwo kwishyurwa, konti, n umubare wa USD.' });
    }

    const payoutRef = 'OCEA-USD-' + Date.now();
    if (supabase) {
      await supabase.from('ocea_ledger').insert([{
        tx_ref: payoutRef,
        mode: 'creator_payout_' + String(payoutProvider).toLowerCase().replace(/\s+/g, '_'),
        creator_handle: creatorHandle || 'creator',
        video_id: null,
        total_amount: usdAmount,
        owner_share: 0,
        creator_share: usdAmount,
        status: 'queued_usd_conversion_ready'
      }]);
    }

    return res.status(200).json({
      ok: true,
      payoutRef,
      currency: 'USD',
      amountUSD: Number(usdAmount.toFixed(2)),
      provider: payoutProvider,
      autoCurrencyConversion: true
    });
  }

  const total = Number(amount || 0);
  if (status === 'successful' || String(txId || '').trim().length >= 4) {
    let ownerShare = 0;
    let creatorShare = 0;

    if (mode === 'owner_ad') {
      ownerShare = Number(total.toFixed(2));
      creatorShare = 0;
    } else if (mode === 'free_1k') {
      ownerShare = Number((total * 0.70).toFixed(2));
      creatorShare = Number((total * 0.30).toFixed(2));
    } else {
      ownerShare = Number((total * 0.40).toFixed(2));
      creatorShare = Number((total * 0.60).toFixed(2));
    }

    if (supabase) {
      if (mode === 'owner_ad') {
        await supabase.from('ocea_ads').update({ unlocked: true }).eq('txid_text', txId);
      }
      await supabase.from('ocea_ledger').insert([{
        tx_ref: String(txId).trim(),
        mode: mode || 'marketplace',
        creator_handle: creatorHandle || 'creator',
        video_id: videoId || null,
        total_amount: total,
        owner_share: ownerShare,
        creator_share: creatorShare,
        status: 'settled'
      }]);
    }
    return res.status(200).json({
      verified: true,
      mode: mode || 'marketplace',
      currency: 'USD',
      ownerShare,
      creatorShare
    });
  }
  return res.status(400).json({ verified: false, error: 'Transaction ID ntiyemewe' });
}
