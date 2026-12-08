class AppError extends Error {}

function validateTitle(rawTitle) {
  const title = typeof rawTitle === 'string' ? rawTitle.trim() : '';
  if (title === '') {
    throw new AppError('Tên việc không được rỗng.');
  }
  return title;
}

function validateId(rawId) {
  if (typeof rawId !== 'string' || !/^[1-9]\d*$/.test(rawId)) {
    throw new AppError(`Số việc không hợp lệ: "${rawId || ''}".`);
  }
  return Number(rawId);
}

function validateDueDate(rawDue) {
  const match = typeof rawDue === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(rawDue) : null;
  if (!match) {
    throw new AppError(`Ngày hạn không hợp lệ: "${rawDue || ''}".`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  if (
    utcDate.getUTCFullYear() !== year ||
    utcDate.getUTCMonth() !== month - 1 ||
    utcDate.getUTCDate() !== day
  ) {
    throw new AppError(`Ngày hạn không có thật: "${rawDue}".`);
  }
  return rawDue;
}

module.exports = { AppError, validateTitle, validateId, validateDueDate };
