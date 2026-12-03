export default value => {
  if (value == null) return value
  return Intl.NumberFormat('it-IT').format(value)
}
