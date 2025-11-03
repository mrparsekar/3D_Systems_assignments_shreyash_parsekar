def rotate(matrix, k=1):
    """
    Rotate a square matrix clockwise by 90° * k.
    Example:
        rotate([[1,2,3],[4,5,6],[7,8,9]], 1)
        → [[7,4,1],[8,5,2],[9,6,3]]
    """
    if not matrix or not all(len(row) == len(matrix) for row in matrix):
        raise ValueError("Matrix must be square")

    n = len(matrix)
    k %= 4  # Only 4 possible rotations
    for _ in range(k):
        # Transpose + reverse each row
        matrix = [list(row) for row in zip(*matrix[::-1])]
    return matrix


if __name__ == "__main__":
    mat = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ]
    print("Original Matrix:")
    for row in mat:
        print(row)

    rotated = rotate(mat, 1)
    print("\nRotated by 90°:")
    for row in rotated:
        print(row)
