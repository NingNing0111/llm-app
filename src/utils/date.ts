/**
 * 传入 "yy-MM-dd HH:mm:ss" 或 "yyyy-MM-dd HH:mm:ss" 字符串，返回 label：
 * - 同一天 -> "今日"
 * - 同一周（以周一为起始） -> "本周"
 * - 同一月 -> "本月"
 * - 其它 -> "yy年MM月" （例如 2025-10-21 -> "25年10月"）
 */
export function getTimeLabel(timeStr: string): string {
  if (!timeStr || typeof timeStr !== "string") return "";

  const trimmed = timeStr.trim();
  const parts = trimmed.split(" ");
  if (parts.length < 1) return "";

  const datePart = parts[0]; // "yyyy-MM-dd" or "yy-MM-dd"
  const timePart = parts[1] ?? "00:00:00";

  const dateSegs = datePart.split("-");
  if (dateSegs.length !== 3) return "";

  let [yStr, mStr, dStr] = dateSegs;
  let yearNum = Number(yStr);
  const monthNum = Number(mStr);
  const dayNum = Number(dStr);

  if (Number.isNaN(yearNum) || Number.isNaN(monthNum) || Number.isNaN(dayNum)) return "";

  // 处理两位年或四位年
  if (yStr.length === 2) {
    // 假设 70-99 -> 1970-1999，00-69 -> 2000-2069（与你原注释逻辑一致）
    const yy = yearNum;
    yearNum = yy >= 70 ? 1900 + yy : 2000 + yy;
  } else if (yStr.length === 4) {
    // 使用 yearNum 直接
  } else {
    // 非法年份表现
    return "";
  }

  // 解析时分秒（容错）
  const timeSegs = timePart.split(":");
  const HH = Number(timeSegs[0] ?? 0);
  const mm = Number(timeSegs[1] ?? 0);
  const ss = Number(timeSegs[2] ?? 0);
  if ([HH, mm, ss].some((v) => Number.isNaN(v))) return "";

  const inputDate = new Date(yearNum, monthNum - 1, dayNum, HH, mm, ss);
  if (isNaN(inputDate.getTime())) return "";

  const now = new Date();

  // 辅助：判断同一天（本地时间）
  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  if (isSameDay(inputDate, now)) return "今日";

  // 辅助：计算以周一为起始的周的起始日期（时分秒归零）
  const startOfWeek = (d: Date) => {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    // getDay(): 0 (Sun) - 6 (Sat); 我们希望周一为 0
    const dayIndex = (x.getDay() + 6) % 7; // Mon->0, Tue->1, ..., Sun->6
    x.setDate(x.getDate() - dayIndex);
    x.setHours(0, 0, 0, 0);
    return x;
  };

  const startInputWeek = startOfWeek(inputDate).getTime();
  const startNowWeek = startOfWeek(now).getTime();
  if (startInputWeek === startNowWeek) return "本周";

  // 同月判断（年 + 月）
  const isSameMonth = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

  if (isSameMonth(inputDate, now)) return "本月";

  // 默认：返回 yy年MM月，year 用两位（示例中你希望 "25年10月"）
  const fullYear = inputDate.getFullYear();
  const twoDigitYear = String(fullYear).slice(-2);
  const month = String(inputDate.getMonth() + 1).padStart(2, "0");
  return `${twoDigitYear}年${month}月`;
}
