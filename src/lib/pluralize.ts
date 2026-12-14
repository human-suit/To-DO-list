const RU_PLURAL_FORMS = ['задача', 'задачи', 'задач'] as const

function pluralForm(count: number): (typeof RU_PLURAL_FORMS)[number] {
  const abs = Math.abs(count) % 100
  const last = abs % 10

  if (abs > 10 && abs < 20) {
    return RU_PLURAL_FORMS[2]
  }

  if (last > 1 && last < 5) {
    return RU_PLURAL_FORMS[1]
  }

  if (last === 1) {
    return RU_PLURAL_FORMS[0]
  }

  return RU_PLURAL_FORMS[2]
}

export function totalLabel(count: number): string {
  return `Всего ${count} ${pluralForm(count)}`
}

export function remainingLabel(count: number): string {
  const verb = count % 10 === 1 && count % 100 !== 11 ? 'Осталась' : 'Осталось'
  return `${verb} ${count} ${pluralForm(count)}`
}
