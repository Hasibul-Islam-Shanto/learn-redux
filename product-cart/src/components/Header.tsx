interface HeaderProps {
  cartItemCount: number;
}

function Header({ cartItemCount }: HeaderProps) {
  return (
    <header className="header">
      <h1>Redux Cart Practice</h1>
      <div>Cart Items: {cartItemCount}</div>
    </header>
  );
}

export default Header;
