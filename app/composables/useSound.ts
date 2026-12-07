export function useSound() {
  const { state } = useProgress()
  let context: AudioContext | null = null

  function audio(): AudioContext | null {
    if (!import.meta.client || !state.value.sound) return null
    const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return null
    if (!context) context = new Ctx()
    if (context.state === 'suspended') void context.resume()
    return context
  }

  function voice(
    freq: number,
    when: number,
    duration: number,
    volume: number,
    bright: boolean,
  ) {
    const ctx = audio()
    if (!ctx) return
    const start = ctx.currentTime + when
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(bright ? 3200 : 900, start)
    const amp = ctx.createGain()
    amp.gain.setValueAtTime(0.0001, start)
    amp.gain.exponentialRampToValueAtTime(volume, start + 0.02)
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    filter.connect(amp)
    amp.connect(ctx.destination)

    const partials: Array<[number, OscillatorType, number]> = bright
      ? [[1, 'sine', 0.85], [2, 'sine', 0.32], [4, 'triangle', 0.08]]
      : [[1, 'triangle', 1], [2, 'sine', 0.15]]

    for (const [mult, type, amount] of partials) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(freq * mult, start)
      gain.gain.value = amount
      osc.connect(gain)
      gain.connect(filter)
      osc.start(start)
      osc.stop(start + duration + 0.04)
    }
  }

  function crackle(when: number, volume: number) {
    const ctx = audio()
    if (!ctx) return
    const length = Math.floor(ctx.sampleRate * 0.18)
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let index = 0; index < length; index += 1) {
      const fade = 1 - index / length
      data[index] = (Math.random() * 2 - 1) * fade * fade
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = 900
    const gain = ctx.createGain()
    const start = ctx.currentTime + when
    gain.gain.setValueAtTime(volume, start)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2)
    source.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    source.start(start)
  }

  function playCorrect() {
    voice(659.25, 0, 0.16, 0.07, true)
    voice(783.99, 0.09, 0.16, 0.07, true)
    voice(1046.5, 0.18, 0.32, 0.06, true)
    crackle(0.01, 0.035)
  }

  function playWrong() {
    voice(392, 0, 0.16, 0.045, false)
    voice(311.13, 0.12, 0.24, 0.04, false)
  }

  function playTap() {
    voice(587.33, 0, 0.07, 0.035, true)
  }

  function playWin() {
    const fanfare = [523.25, 659.25, 783.99, 1046.5]
    fanfare.forEach((freq, index) => {
      voice(freq, index * 0.12, 0.24, 0.075, true)
    })
    voice(1318.5, 0.52, 0.36, 0.05, true)
    crackle(0.02, 0.09)
    crackle(0.28, 0.08)
    crackle(0.52, 0.11)
  }

  function speak(text: string, lang = 'en-US') {
    if (!import.meta.client || !state.value.sound) return
    if (!('speechSynthesis' in window)) return
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = 0.82
    const prefix = lang.slice(0, 2).toLowerCase()
    const voiceName = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith(prefix))
    if (voiceName) utterance.voice = voiceName
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  function playPop() {
    const ctx = audio()
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const start = ctx.currentTime
    osc.type = 'sine'
    osc.frequency.setValueAtTime(640, start)
    osc.frequency.exponentialRampToValueAtTime(180, start + 0.12)
    gain.gain.setValueAtTime(0.07, start)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + 0.16)
  }

  function playNote(freq: number) {
    voice(freq, 0, 0.42, 0.07, true)
  }

  return { playCorrect, playWrong, playTap, playWin, playPop, playNote, speak }
}
