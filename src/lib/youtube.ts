/**
 * Extrai o ID de 11 caracteres de um link do YouTube ou devolve o próprio
 * valor se já for só o ID.
 *
 * Exemplos aceitos:
 * - `zjqk1bg5AAw`
 * - `https://www.youtube.com/watch?v=zjqk1bg5AAw&t=12s`
 * - `https://youtu.be/zjqk1bg5AAw`
 */
export function toYoutubeVideoId(input: string): string {
  const s = input.trim()
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) {
    return s
  }
  const fromPath =
    s.match(
      /youtube\.com\/(?:watch\?[^#]*[&?]v=|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/
    ) ?? s.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)
  if (fromPath?.[1]) {
    return fromPath[1]
  }
  const vOnly = s.match(/[?&]v=([a-zA-Z0-9_-]{11})/)
  if (vOnly?.[1]) {
    return vOnly[1]
  }
  throw new Error(
    `Não foi possível obter o ID do YouTube. Cole a URL (watch, youtu.be ou shorts) ou os 11 caracteres do vídeo. Recebido: ${input}`
  )
}
