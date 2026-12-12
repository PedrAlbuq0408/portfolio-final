function Button({ children, ...props }) {
  return (
    <button className="bg-green-700 text-white px-4 py-2 rounded cursor-pointer" {...props}>
      {children}
    </button>
  )
}

export default Button