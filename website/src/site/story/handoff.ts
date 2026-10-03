// Where the story's two departing lights leave the bottom edge of the screen, as
// fractions of its width: cyan (Infrastructure) then lavender (Imagery). The 3D
// scene exits there and the endeavors section's lights start there, so the hand-off
// is seamless. Kept apart from the 3D code so the home page can import it cheaply.
export const EXIT_X = [0.35, 0.65] as const
