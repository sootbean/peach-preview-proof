// stands in for an app whose native build needs its own setting
module.exports = ({ config }) => {
  const api = process.env.EXPO_PUBLIC_PROOF_API
  if (!api) throw new Error('EXPO_PUBLIC_PROOF_API is not set')
  console.error(`app config sees EXPO_PUBLIC_PROOF_API=${api}`)
  return { ...config, extra: { ...config.extra, api } }
}
