def first_non_repeating(s: str) -> str:
    """
    Return the first non-repeating character in a string.
    Case-sensitive.
    """
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1

    for ch in s:
        if freq[ch] == 1:
            return ch
    return ''


if __name__ == "__main__":
    examples = ["swiss", "aabb", "abcabcde", "AaBbA", "x"]
    for ex in examples:
        print(f"{ex} → {first_non_repeating(ex)}")
