/**
 * Injects Cloudinary automatic format, quality, and responsive width transformations.
 */
export function optimizeCloudinaryUrl(url = '', width = 800) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url
  }
  if (url.includes('/image/upload/f_auto') || url.includes('/image/upload/q_auto')) {
    return url
  }
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width},c_limit/`)
}
