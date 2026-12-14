import React from "react";

function Image({ src, alt, href, width }) {
    if (!src) {
        return null;
    }

    return (
        <a href={href} target="_blank" rel="noopener noreferrer">
            <img
                id="city-img"
                src={src}
                alt={alt}
                style={{ width: `${width}px` }}
            />
        </a>
    );
}

export default Image;