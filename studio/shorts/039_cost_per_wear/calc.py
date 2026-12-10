"""Short 039 arithmetic (10 Dec 2026): cost per wear, the illustration from main16 (wear counts are an example, not a test of any product or shop)."""
for name, price, wears in (("Shirt A", 60, 10), ("Shirt B", 150, 60)):
    print(f"{name}: R{price} / {wears} wears = R{price / wears:.2f} a wear")
