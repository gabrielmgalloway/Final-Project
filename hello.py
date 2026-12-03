"""A small test script to confirm code reaches GitHub."""
import random


def roll_dice(sides: int = 6, count: int = 2) -> list[int]:
    return [random.randint(1, sides) for _ in range(count)]


if __name__ == "__main__":
    rolls = roll_dice()
    print(f"Hello from Final-Project! You rolled {rolls} (total {sum(rolls)})")
