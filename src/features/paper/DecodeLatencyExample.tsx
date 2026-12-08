import type { PaperScene } from '../../papers/types';
import './decode-latency.css';

export function DecodeLatencyExample({
  example,
}: {
  example: NonNullable<PaperScene['latencyExample']>;
}) {
  const { firstTokenSeconds, outputTokens, tokenIntervalMs } = example;
  const remainingTokens = outputTokens - 1;
  const decodeSeconds = (remainingTokens * tokenIntervalMs) / 1000;
  const completionSeconds = firstTokenSeconds + decodeSeconds;

  return (
    <figure className="decode-latency">
      <figcaption>응답 시간 예시 · 논문 측정값 아님</figcaption>
      <ol className="decode-latency-flow">
        <li>
          <span>요청 → 입력 처리 → 첫 토큰</span>
          <strong>{firstTokenSeconds}초</strong>
        </li>
        <li>
          <span>이후 {remainingTokens}개 토큰을 차례로 생성</span>
          <strong>+{decodeSeconds.toFixed(2)}초</strong>
        </li>
      </ol>
      <p className="decode-latency-total">
        총 {outputTokens}개 토큰 완료 <strong>약 {completionSeconds.toFixed(2)}초</strong>
      </p>
      <p className="decode-latency-formula">
        {firstTokenSeconds}초 + ({outputTokens} − 1) × {tokenIntervalMs}ms
      </p>
      <p className="decode-latency-assumption">
        첫 토큰 이후 평균 생성 간격을 {tokenIntervalMs}ms로 가정
      </p>
    </figure>
  );
}
