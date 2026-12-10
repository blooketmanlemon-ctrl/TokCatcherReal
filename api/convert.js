
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Please use POST."
    });
  }

  try {
    const { url } = req.body || {};

    if (!url || typeof url !== "string") {
      return res.status(400).json({
        error: "Please paste a video link."
      });
    }

    let parsed;

    try {
      parsed = new URL(url);
    } catch {
      return res.status(400).json({
        error: "That link is not valid."
      });
    }

    if (!["https:", "http:"].includes(parsed.protocol)) {
      return res.status(400).json({
        error: "Only HTTP and HTTPS links are supported."
      });
    }

    const isDirectMp4 =
      /\.mp4$/i.test(parsed.pathname);

    if (!isDirectMp4) {
      return res.status(400).json({
        error:
          "This is not a direct MP4 file link. TikTok page links need an authorized video download source."
      });
    }

    return res.status(200).json({
      downloadUrl: parsed.href
    });

  } catch {
    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
}
