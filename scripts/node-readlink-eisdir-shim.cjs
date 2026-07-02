const fs = require('node:fs');

function normalizeReadlinkError(error, path) {
  if (error && error.code === 'EISDIR') {
    try {
      const stat = fs.lstatSync(path);
      if (!stat.isSymbolicLink()) {
        error.code = 'EINVAL';
      }
    } catch {
      // Preserve the original failure if the path cannot be inspected.
    }
  }
  throw error;
}

const originalReadlinkSync = fs.readlinkSync;
fs.readlinkSync = function patchedReadlinkSync(path, options) {
  try {
    return originalReadlinkSync.call(this, path, options);
  } catch (error) {
    return normalizeReadlinkError(error, path);
  }
};

const originalReadlink = fs.readlink;
fs.readlink = function patchedReadlink(path, options, callback) {
  if (typeof options === 'function') {
    callback = options;
    options = undefined;
  }

  return originalReadlink.call(this, path, options, (error, linkString) => {
    if (error && error.code === 'EISDIR') {
      try {
        const stat = fs.lstatSync(path);
        if (!stat.isSymbolicLink()) {
          error.code = 'EINVAL';
        }
      } catch {
        // Preserve the original failure if the path cannot be inspected.
      }
    }
    callback(error, linkString);
  });
};

if (fs.promises && fs.promises.readlink) {
  const originalPromisesReadlink = fs.promises.readlink;
  fs.promises.readlink = async function patchedPromisesReadlink(path, options) {
    try {
      return await originalPromisesReadlink.call(this, path, options);
    } catch (error) {
      return normalizeReadlinkError(error, path);
    }
  };
}
