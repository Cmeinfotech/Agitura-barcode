function nowStamp() {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  }).format(new Date());
}

module.exports = { nowStamp };
