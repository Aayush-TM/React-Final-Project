export function normalizeIngredients(rawDrink) {
  const list = []

  for (let i = 1; i <= 15; i++) {
    const name = rawDrink[`strIngredient${i}`]
    const measure = rawDrink[`strMeasure${i}`]

    if (name && name.trim() !== '') {
      list.push({
        name: name.trim(),
        measure: measure ? measure.trim() : 'To taste',
      })
    }
  }

  return list
}