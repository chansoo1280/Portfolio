export const geometryTolerance = 0.5
export const codecMaxMae = 4.0
export const codecMaxStrongRatio = 0.035
// Immutable-base A/A captures showed at most ten 1-channel-level pixels.
export const maxQuantizationNoisePixels = 16

export function classifyComparison(summary) {
  const reasons = []
  if (summary.geometry.differences.length) reasons.push('geometry or semantics')
  if (summary.unexpected !== 0) reasons.push('unexpected pixels or dimensions')
  if (summary.quantizationNoise > maxQuantizationNoisePixels) reasons.push('quantization limit')
  if (summary.repeatUnexpected !== 0 || summary.repeatNoise > maxQuantizationNoisePixels ||
      summary.candidateRepeatUnexpected !== 0 || summary.candidateRepeatNoise > maxQuantizationNoisePixels) reasons.push('unstable repeated capture')
  if (summary.imageStats.some(image => image.mae > codecMaxMae || image.strongRatio > codecMaxStrongRatio)) reasons.push('image quality limit')
  if (summary.jsErrors?.length || summary.localFailures?.length) reasons.push('runtime or resource failure')
  if (reasons.length) return { status: 'regression', reasons }
  if (summary.imageStats.some(image => image.changed > 0)) return { status: 'codec-only', reasons: ['same-original responsive image variants'] }
  return { status: 'unchanged', reasons: [] }
}