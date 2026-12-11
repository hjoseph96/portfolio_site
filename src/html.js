import React from "react"
import PropTypes from "prop-types"

export default function HTML(props) {
  return (
    <html {...props.htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"
        />
        <title>Herbert Joseph | CEO @ Makeshift Software</title>
        <meta name="description" content="7x Technical Founder" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://herbertjoseph.com/" />

        <!-- Open Graph / Facebook -->
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Herbert Joseph | CEO @ Makeshift Software" />
        <meta property="og:description" content="7x Technical Founder" />
        <meta property="og:url" content="https://herbertjoseph.com/" />
        <meta property="og:image" content="https://herbertjoseph.com/public/hj_opengraph.png" />
        <meta property="og:site_name" content="herbertjoseph" />

        <!-- Twitter -->
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Herbert Joseph | CEO @ Makeshift Software" />
        <meta name="twitter:description" content="7x Technical Founder" />
        <meta name="twitter:image" content="https://herbertjoseph.com/public/hj_opengraph.png" />
        <meta name="twitter:site" content="@taicho" />
        {props.headComponents}
      </head>
      <body {...props.bodyAttributes}>
        {props.preBodyComponents}
        <div
          key={`body`}
          id="___gatsby"
          dangerouslySetInnerHTML={{ __html: props.body }}
        />
        {props.postBodyComponents}
      </body>
    </html>
  )
}

HTML.propTypes = {
  htmlAttributes: PropTypes.object,
  headComponents: PropTypes.array,
  bodyAttributes: PropTypes.object,
  preBodyComponents: PropTypes.array,
  body: PropTypes.string,
  postBodyComponents: PropTypes.array,
}
