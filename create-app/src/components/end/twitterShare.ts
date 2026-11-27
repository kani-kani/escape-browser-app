import { type TwitterShareSnapshot } from '../../app/gameSlice';
import { TWITTER_SHARE_TEXT } from '../../const/end/twitterShare';
import { formatSeconds } from '../puzzle/CrabCompanion';

export const buildTwitterShareUrl = (
  snapshot: TwitterShareSnapshot | null,
  isFirstTrySuccess: boolean
): string => {
  const pageUrl = window.location.origin + window.location.pathname;
  let text = '';

  if (snapshot && snapshot.finalStatus === 'TRUE_END' && isFirstTrySuccess) {
    const t = TWITTER_SHARE_TEXT.firstTrySuccess;
    text =
      `${t.header}\n` +
      `${t.clearTimePrefix}${formatSeconds(snapshot.totalElapsedSeconds)}\n` +
      `${t.challengersPrefix}${snapshot.initialChallengersCount}${t.challengersMiddle}${snapshot.initialSuccessCount}${t.challengersSuffix}\n` +
      `${t.footer}\n` +
      `${TWITTER_SHARE_TEXT.hashtags}`;
  } else if (snapshot && snapshot.finalStatus === 'TRUE_END') {
    const t = TWITTER_SHARE_TEXT.retrySuccess;
    text = `${t.header}\n${t.body}\n${TWITTER_SHARE_TEXT.hashtags}`;
  } else {
    const t = TWITTER_SHARE_TEXT.inProgress;
    text = `${t.header}\n${t.body}\n${TWITTER_SHARE_TEXT.hashtags}`;
  }

  const params = new URLSearchParams({
    text,
    url: pageUrl,
  });

  return `https://x.com/intent/tweet?${params.toString()}`;
};