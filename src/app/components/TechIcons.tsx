import React from "react";

export const HtmlIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
    >
        <path d="M12 2L1 5v14l11 3 11-3V5L12 2zm0 2.2l8.8 2.4-1 11.2L12 20.2 4.2 17.8 3.2 6.6 12 4.2zm-4.7 6.4L7 9h10l-.4 4h-6l.2 2h5.6l-.3 3.4-4.1 1.1-4.1-1.1-.2-2.3H5.6l.3 4.2 6.1 1.6 6.1-1.6.6-6.4H7.3z" />
    </svg>
);

export const CssIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
    >
        <path d="M12 2L1 5v14l11 3 11-3V5L12 2zm0 2.2l8.8 2.4-1 11.2L12 20.2 4.2 17.8 3.2 6.6 12 4.2zm4.7 3.4H7l.4 4h4.8l-.4 3-3.8 1-3.8-1-.1-1.8H6l.2 3.4 5.8 1.6 5.8-1.6.7-6.6H8.2l-.2-2h9.2l-.5-2z" />
    </svg>
);

export const JsIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <rect width="256" height="256" fill="#F7DF1E" rx="28" />
        <path d="M67.312 213.932l19.59-11.856c3.78 6.701 7.218 12.371 15.465 12.371 7.905 0 12.889-3.092 12.889-15.12v-81.798h24.057v82.138c0 24.917-14.606 36.259-35.916 36.259-19.245 0-30.416-9.967-36.087-21.996M152.381 211.354l19.588-11.341c5.157 8.421 11.859 14.607 23.715 14.607 9.969 0 16.325-4.984 16.325-11.858 0-8.248-6.53-11.17-17.528-15.98l-6.013-2.58c-17.357-7.387-28.87-16.667-28.87-36.257 0-18.044 13.747-31.792 35.228-31.792 15.294 0 26.292 5.328 34.196 19.247l-18.732 12.03c-4.125-7.389-8.591-10.31-15.465-10.31-7.046 0-11.514 4.468-11.514 10.31 0 7.217 4.468 10.14 14.778 14.608l6.014 2.577c20.45 8.765 31.963 17.7 31.963 37.804 0 21.654-17.012 33.51-39.867 33.51-22.339 0-36.774-10.654-43.819-24.574" fill="#000" />
    </svg>
);

export const TsIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#3178C6" />
        <path
            d="M10.5 16h-2v-6h-3v-2h8v2h-3v6zm6.5 0h-2v-1c-.5.8-1.5 1.2-2.5 1.2-1.8 0-2.8-1-2.8-3.2v-3h2v2.8c0 .8.2 1.2 1 1.2.8 0 1.3-.5 1.3-1.5v-2.5h2v6z"
            fill="white"
        />
    </svg>
);

export const ReactIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-11.5 -10.23174 23 20.46348"
        fill="currentColor"
        className={className}
    >
        <title>React</title>
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
    </svg>
);

export const NextJsIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <mask id="a" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
            <circle cx="90" cy="90" r="90" fill="#000" />
        </mask>
        <g mask="url(#a)">
            <circle cx="90" cy="90" r="90" fill="#000" />
            <path d="M149.508 157.52L69.142 54H54v71.97h12.114V69.384l73.885 95.461a90.304 90.304 0 009.509-7.325z" fill="url(#b)" />
            <path d="M115 54h12v72h-12z" fill="url(#c)" />
        </g>
        <defs>
            <linearGradient id="b" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                <stop stop-color="#fff" />
                <stop offset="1" stop-color="#fff" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="c" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
                <stop stop-color="#fff" />
                <stop offset="1" stop-color="#fff" stop-opacity="0" />
            </linearGradient>
        </defs>
    </svg>
);

export const SassIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M128 0C57.308 0 0 57.308 0 128s57.308 128 128 128 128-57.308 128-128S198.692 0 128 0zm-3.84 196.48c-1.92 0-3.84-.32-5.44-.96-3.2-1.28-5.44-3.52-6.72-6.72-1.28-3.2-1.28-6.72 0-9.92 1.28-3.2 3.52-5.44 6.72-6.72 3.2-1.28 6.72-1.28 9.92 0 3.2 1.28 5.44 3.52 6.72 6.72 1.28 3.2 1.28 6.72 0 9.92-1.28 3.2-3.52 5.44-6.72 6.72-1.6.64-3.52.96-5.44.96zm67.84-76.8c-6.4 12.8-19.2 22.4-32 28.8-12.8 6.4-25.6 9.6-38.4 9.6-12.8 0-25.6-3.2-38.4-9.6-12.8-6.4-25.6-16-32-28.8-6.4-12.8-9.6-25.6-9.6-38.4 0-12.8 3.2-25.6 9.6-38.4 6.4-12.8 19.2-22.4 32-28.8 12.8-6.4 25.6-9.6 38.4-9.6 12.8 0 25.6 3.2 38.4 9.6 12.8 6.4 25.6 16 32 28.8 6.4 12.8 9.6 25.6 9.6 38.4 0 12.8-3.2 25.6-9.6 38.4z" fill="#CC6699" />
    </svg>
);

export const TailwindIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path
            d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.8 2.1 1.4.9 1 1.9 2.1 4.1 2.1 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.5-.9-2.2-1.5-.7-1-1.7-2-3.9-2zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.8 2.1 1.4.9 1 1.9 2.1 4.1 2.1 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.5-.9-2.2-1.5-.7-1-1.7-2-3.9-2z"
            fill="#38B2AC"
        />
    </svg>
);

export const MaterialUiIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M0 2.5l12 6 12-6-12-6L0 2.5zm12 19l-9.5-4.8v-7.9l-2.5-1.2v10.3L12 24l12-6.1V7.6l-2.5 1.2v7.9L12 21.5zm0-9.4l7.1-3.6-7.1-3.5-7.1 3.5 7.1 3.6z" fill="#007FFF" />
    </svg>
);

export const ShadcnUiIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <rect width="256" height="256" rx="60" fill="#000" />
        <path d="M128 24L232 128L128 232L24 128L128 24Z" fill="#fff" fill-opacity="0.1" />
        <path d="M128 24L232 128L128 232" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M128 24L24 128L128 232" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="0.5" />
    </svg>
);

export const StyledComponentsIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M128 0C57.3 0 0 57.3 0 128s57.3 128 128 128 128-57.3 128-128S198.7 0 128 0zm52.7 93.2c-1.2 26.4-19.5 49.6-47.9 49.6-28.4 0-46.7-23.2-47.9-49.6 1.2-26.4 19.5-49.6 47.9-49.6 28.4 0 46.7 23.2 47.9 49.6zm-47.9-62.4c-35.2 0-60.8 28.4-60.8 62.4 0 34 25.6 62.4 60.8 62.4 35.2 0 60.8-28.4 60.8-62.4 0-34-25.6-62.4-60.8-62.4z" fill="#DB7093" />
        <path d="M185.3 126.4c14.4-8.3 24.8-23.2 24.8-40.8 0-17.6-10.4-32.5-24.8-40.8 14.4 8.3 24.8 23.2 24.8 40.8 0 17.6-10.4 32.5-24.8 40.8z" fill="#DB7093" opacity="0.8" />
    </svg>
);

export const ZustandIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor">
        <path d="M43.7,66.8 L28.3,86.8 C27.6,87.6 26.7,88 25.4,88 H16.3 C14.3,88 13.1,86.3 13.9,84.4 L26.3,55.3 C27,53.8 28.3,53.2 30.1,53.2 H43.8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M54.1,28.7 L69.5,8.8 C70.2,8 71.1,7.6 72.4,7.6 H81.4 C83.4,7.6 84.6,9.3 83.8,11.2 L71.5,40.1 C70.8,41.7 69.5,42.4 67.7,42.4 H53.9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M46.7,18.4 L34.3,47.5 C33.6,49 32.3,49.6 30.5,49.6 H17 C14.2,49.6 12.3,47.5 13.3,45 L20.5,28.2 C21.1,26.7 22.4,26.1 24.2,26.1 H39.1 L36.7,31.6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M51,77.2 L63.4,48.1 C64.1,46.6 65.4,46 67.3,46 H80.7 C83.5,46 85.5,48.1 84.4,50.7 L77.2,67.4 C76.6,68.9 75.3,69.5 73.5,69.5 H58.7 L61.1,64" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const ReduxIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="#764ABC" />
    </svg>
);

export const ReactHookFormIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12.9,2.4l-1.8,0l-1.6,4.7l-4.7,0l3.8,2.7l-1.5,4.5l3.9-2.8l3.9,2.8l-1.5-4.5l3.8-2.7l-4.7,0L12.9,2.4z M12,18.5c-3.6,0-6.5-2.9-6.5-6.5S8.4,5.5,12,5.5s6.5,2.9,6.5,6.5S15.6,18.5,12,18.5z" fill="#EC5990" />
    </svg>
);

export const GitIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 92 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M90.156 41.965L50.036 1.848a5.918 5.918 0 00-8.372 0l-8.328 8.332 10.566 10.566a7.03 7.03 0 017.23 1.684 7.043 7.043 0 011.673 7.277l10.183 10.184a7.026 7.026 0 017.278 1.672 7.04 7.04 0 010 9.957 7.045 7.045 0 01-9.961 0 7.038 7.038 0 01-1.532-7.66l-9.5-9.497V59.36a7.04 7.04 0 011.86 11.29 7.04 7.04 0 01-9.957 0 7.04 7.04 0 010-9.958 7.034 7.034 0 012.308-1.539V33.926a7.001 7.001 0 01-3.82-9.234L29.242 14.272 1.73 41.777a5.925 5.925 0 000 8.371L41.852 90.27a5.925 5.925 0 008.371 0l39.933-39.934a5.925 5.925 0 000-8.371" fill="#F05032" />
    </svg>
);

export const GitHubIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.339 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.48 3.97-1.325 6.833-5.071 6.833-9.488C22 6.477 17.522 2 12 2z" />
    </svg>
);

export const ViteIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 410 404"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M399.641 59.5246L215.643 388.545C211.844 395.338 202.084 395.378 198.228 388.618L10.5817 59.5563C6.38087 52.1896 12.6802 43.2665 21.0281 44.7586L205.223 77.6824C206.398 77.8924 207.601 77.8904 208.776 77.6763L389.119 44.8058C397.439 43.2894 403.768 52.1434 399.641 59.5246Z" fill="url(#paint0_linear)" />
        <path d="M292.965 1.5744L156.801 28.2552C154.563 28.6937 152.906 30.5903 152.771 32.8664L144.395 174.33C144.198 177.662 147.258 180.248 150.51 179.498L188.42 170.749C191.967 169.931 195.172 173.055 194.443 176.622L183.18 231.775C182.422 235.487 185.907 238.661 189.532 237.56L212.947 230.446C216.577 229.344 220.065 232.527 219.297 236.242L201.398 322.875C200.278 328.294 207.486 331.249 210.492 326.603L212.5 323.5L323.454 102.072C325.312 98.3645 322.108 94.137 318.036 94.9228L279.014 102.454C275.347 103.161 272.227 99.746 273.262 96.1583L298.731 7.86689C299.767 4.27314 296.636 0.855181 292.965 1.5744Z" fill="url(#paint1_linear)" />
        <defs>
            <linearGradient id="paint0_linear" x1="6.00017" y1="32.9999" x2="235" y2="344" gradientUnits="userSpaceOnUse">
                <stop stop-color="#41D1FF" />
                <stop offset="1" stop-color="#BD34FE" />
            </linearGradient>
            <linearGradient id="paint1_linear" x1="194.651" y1="8.81818" x2="236.076" y2="292.989" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FFEA83" />
                <stop offset="0.0833333" stop-color="#FFDD35" />
                <stop offset="1" stop-color="#FFA800" />
            </linearGradient>
        </defs>
    </svg>
);

export const PostmanIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M254.953 144.253c8.959-49.027-14.345-98.505-58.24-123.811-43.894-25.306-98.988-21.277-137.95 10.093-38.961 31.37-56.001 82.33-42.693 127.703 13.308 45.372 54.213 78.908 102.49 84.006 48.277 5.098 95.239-18.944 117.701-60.218 22.462-41.274 24.476-91.746 5.046-135.773" fill="#FF6C37" />
        <path d="M174.2 81.6c-1.6-1.6-4.1-1.6-5.7 0l-40.4 40.4-13.5-13.5c-1.6-1.6-4.1-1.6-5.7 0-1.6 1.6-1.6 4.1 0 5.7l16.4 16.4c.8.8 1.8 1.2 2.8 1.2s2.1-.4 2.8-1.2l43.3-43.3c1.6-1.6 1.6-4.1 0-5.7z" fill="#fff" />
    </svg>
);

export const VsCodeIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <mask id="a">
            <path d="M181.534 254.252a15.934 15.934 0 0014.784-.428l52.378-31.685a15.922 15.922 0 007.304-13.357V47.218A15.922 15.922 0 00248.696 33.86l-52.378-31.684a15.933 15.933 0 00-18.252 1.932l-89.898 84.69-38.941-29.14a10.634 10.634 0 00-13.563.606L3.408 87.277a10.637 10.637 0 00-.006 15.147l33.294 30.516-33.294 30.515a10.636 10.636 0 00.006 15.147l32.256 27.013a10.634 10.634 0 0013.563.606l38.941-29.14 89.898 84.69a15.937 15.937 0 003.468 2.481z" fill="#fff" />
        </mask>
        <g mask="url(#a)">
            <path d="M246.135 33.86l-52.378-31.684a15.933 15.933 0 00-18.252 1.932L3.408 192.74a10.637 10.637 0 00-.006 15.147l32.256 27.013a10.634 10.634 0 0013.563.606L254.893 47.218A15.922 15.922 0 00246.135 33.86z" fill="#0065A9" />
            <path d="M246.135 222.14l-52.378 31.684a15.933 15.933 0 01-18.252-1.932L3.408 63.26a10.637 10.637 0 01-.006-15.147l32.256-27.013a10.634 10.634 0 0113.563-.606L254.893 208.782a15.922 15.922 0 01-8.758 13.357z" fill="#007ACC" />
            <path d="M193.934 253.824a15.933 15.933 0 0014.784-.428l52.378-31.685a15.922 15.922 0 007.304-13.357V47.218A15.922 15.922 0 00260.696 33.86l-52.378-31.684a15.933 15.933 0 00-18.252 1.932l-89.898 84.69 89.898 84.69a15.937 15.937 0 003.468 2.481z" fill="#1F9CF0" />
        </g>
        <path d="M181.534 254.252a15.934 15.934 0 0014.784-.428l52.378-31.685a15.922 15.922 0 007.304-13.357V47.218A15.922 15.922 0 00248.696 33.86l-52.378-31.684a15.933 15.933 0 00-18.252 1.932l-89.898 84.69-38.941-29.14a10.634 10.634 0 00-13.563.606L3.408 87.277a10.637 10.637 0 00-.006 15.147l33.294 30.516-33.294 30.515a10.636 10.636 0 00.006 15.147l32.256 27.013a10.634 10.634 0 0013.563.606l38.941-29.14 89.898 84.69a15.937 15.937 0 003.468 2.481z" fill="#0065A9" opacity=".25" />
    </svg>
);

export const CursorIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <rect width="256" height="256" rx="60" fill="#000" />
        <path d="M128 24C68.235 24 24 68.235 24 128s44.235 104 104 104 104-44.235 104-104S187.765 24 128 24zm0 192c-48.523 0-88-39.477-88-88s39.477-88 88-88 88 39.477 88 88-39.477 88-88 88z" fill="#fff" />
        <circle cx="128" cy="128" r="40" fill="#00D1FF" />
    </svg>
);

export const ExpoIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M128 0C57.308 0 0 57.308 0 128s57.308 128 128 128 128-57.308 128-128S198.692 0 128 0zm0 234.667C64.205 234.667 21.333 191.795 21.333 128S64.205 21.333 128 21.333 234.667 64.205 234.667 128 191.795 234.667 128 234.667z" fill="#000020" />
        <path d="M128 42.667c-47.128 0-85.333 38.205-85.333 85.333S80.872 213.333 128 213.333s85.333-38.205 85.333-85.333S175.128 42.667 128 42.667zm0 149.333c-35.346 0-64-28.654-64-64s28.654-64 64-64 64 28.654 64 64-28.654 64-64 64z" fill="#000020" />
        <circle cx="128" cy="128" r="42.667" fill="#000020" />
    </svg>
);
