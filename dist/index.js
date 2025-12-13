'use strict';

var react = require('react');
var clsx = require('clsx');
var tailwindMerge = require('tailwind-merge');
var jsxRuntime = require('react/jsx-runtime');
var nextThemes = require('next-themes');

// src/components/button.tsx
function cn(...inputs) {
  return tailwindMerge.twMerge(clsx.clsx(inputs));
}
var variantStyles = {
  primary: cn(
    "bg-foreground text-background",
    "hover:opacity-90",
    "active:opacity-80"
  ),
  secondary: cn(
    "bg-surface border border-border text-foreground",
    "hover:bg-card hover:border-border-hover"
  ),
  ghost: cn(
    "bg-transparent text-foreground",
    "hover:bg-surface"
  ),
  danger: cn(
    "bg-red-500 text-white",
    "hover:bg-red-600",
    "dark:bg-red-600 dark:hover:bg-red-700"
  )
};
var sizeStyles = {
  sm: "h-8 px-3 text-sm rounded-md",
  md: "h-10 px-4 text-sm rounded-lg",
  lg: "h-12 px-6 text-base rounded-lg"
};
var Button = react.forwardRef(
  ({
    variant = "primary",
    size = "md",
    className,
    children,
    isLoading,
    disabled,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        ref,
        className: cn(
          "inline-flex items-center justify-center gap-2",
          "font-medium",
          "transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          variantStyles[variant],
          sizeStyles[size],
          className
        ),
        disabled: disabled || isLoading,
        ...props,
        children: [
          isLoading && /* @__PURE__ */ jsxRuntime.jsxs(
            "svg",
            {
              className: "animate-spin h-4 w-4",
              xmlns: "http://www.w3.org/2000/svg",
              fill: "none",
              viewBox: "0 0 24 24",
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  "circle",
                  {
                    className: "opacity-25",
                    cx: "12",
                    cy: "12",
                    r: "10",
                    stroke: "currentColor",
                    strokeWidth: "4"
                  }
                ),
                /* @__PURE__ */ jsxRuntime.jsx(
                  "path",
                  {
                    className: "opacity-75",
                    fill: "currentColor",
                    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  }
                )
              ]
            }
          ),
          children
        ]
      }
    );
  }
);
Button.displayName = "Button";
var Card = react.forwardRef(
  ({ className, children, hover, gradientBorder, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        ref,
        className: cn(
          "rounded-xl border border-border bg-card p-6",
          hover && "card-hover",
          gradientBorder && "gradient-border-hover",
          className
        ),
        ...props,
        children
      }
    );
  }
);
Card.displayName = "Card";
var CardHeader = react.forwardRef(
  ({ className, children, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        ref,
        className: cn("mb-4", className),
        ...props,
        children
      }
    );
  }
);
CardHeader.displayName = "CardHeader";
var CardTitle = react.forwardRef(
  ({ className, children, as: Tag = "h3", ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      Tag,
      {
        ref,
        className: cn("text-lg font-medium tracking-tight", className),
        ...props,
        children
      }
    );
  }
);
CardTitle.displayName = "CardTitle";
var CardDescription = react.forwardRef(
  ({ className, children, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "p",
      {
        ref,
        className: cn("text-sm text-text-muted", className),
        ...props,
        children
      }
    );
  }
);
CardDescription.displayName = "CardDescription";
var CardContent = react.forwardRef(
  ({ className, children, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        ref,
        className: cn(className),
        ...props,
        children
      }
    );
  }
);
CardContent.displayName = "CardContent";
var Input = react.forwardRef(
  ({ className, error, type = "text", ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        ref,
        type,
        className: cn(
          "flex h-10 w-full rounded-lg border bg-surface px-3 py-2",
          "text-sm text-foreground placeholder:text-text-muted",
          "transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-red-500 focus-visible:ring-red-500" : "border-border hover:border-border-hover",
          className
        ),
        ...props
      }
    );
  }
);
Input.displayName = "Input";
var Textarea = react.forwardRef(
  ({ className, error, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "textarea",
      {
        ref,
        className: cn(
          "flex min-h-[100px] w-full rounded-lg border bg-surface px-3 py-2",
          "text-sm text-foreground placeholder:text-text-muted",
          "transition-colors resize-y",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-red-500 focus-visible:ring-red-500" : "border-border hover:border-border-hover",
          className
        ),
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
var Label = react.forwardRef(
  ({ className, children, required, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "label",
      {
        ref,
        className: cn(
          "text-sm font-medium text-foreground",
          className
        ),
        ...props,
        children: [
          children,
          required && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-red-500 ml-1", children: "*" })
        ]
      }
    );
  }
);
Label.displayName = "Label";
var variantStyles2 = {
  default: "bg-surface text-text-muted border-border",
  success: "bg-green-500/10 text-green-500 border-green-500/20",
  warning: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  error: "bg-red-500/10 text-red-500 border-red-500/20",
  info: "bg-accent-blue/10 text-accent-blue border-accent-blue/20"
};
function Badge({
  variant = "default",
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5",
        "text-xs font-medium",
        variantStyles2[variant],
        className
      ),
      ...props,
      children
    }
  );
}
function ThemeProvider({
  children,
  defaultTheme = "system",
  forcedTheme
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    nextThemes.ThemeProvider,
    {
      attribute: "class",
      defaultTheme,
      forcedTheme,
      enableSystem: true,
      disableTransitionOnChange: true,
      children
    }
  );
}

// node_modules/lucide-react/dist/esm/shared/src/utils.js
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();

// node_modules/lucide-react/dist/esm/defaultAttributes.js
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// node_modules/lucide-react/dist/esm/Icon.js
var Icon = react.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => {
    return react.createElement(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => react.createElement(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var createLucideIcon = (iconName, iconNode) => {
  const Component = react.forwardRef(
    ({ className, ...props }, ref) => react.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
      ...props
    })
  );
  Component.displayName = `${iconName}`;
  return Component;
};

// node_modules/lucide-react/dist/esm/icons/moon.js
var Moon = createLucideIcon("Moon", [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
]);

// node_modules/lucide-react/dist/esm/icons/sun.js
var Sun = createLucideIcon("Sun", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
]);
function ThemeToggle({ className }) {
  const { theme, setTheme } = nextThemes.useTheme();
  const [mounted, setMounted] = react.useState(false);
  react.useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        className: cn(
          "relative h-9 w-9 rounded-lg border border-border bg-surface",
          "flex items-center justify-center",
          "transition-colors hover:bg-card",
          className
        ),
        "aria-label": "Cambiar tema",
        children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "h-4 w-4" })
      }
    );
  }
  const isDark = theme === "dark";
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      onClick: () => setTheme(isDark ? "light" : "dark"),
      className: cn(
        "relative h-9 w-9 rounded-lg border border-border bg-surface",
        "flex items-center justify-center",
        "transition-colors hover:bg-card hover:border-border-hover",
        className
      ),
      "aria-label": isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro",
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          Sun,
          {
            className: cn(
              "h-4 w-4 transition-all",
              isDark ? "rotate-0 scale-100" : "rotate-90 scale-0"
            )
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          Moon,
          {
            className: cn(
              "absolute h-4 w-4 transition-all",
              isDark ? "-rotate-90 scale-0" : "rotate-0 scale-100"
            )
          }
        )
      ]
    }
  );
}
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/moon.js:
lucide-react/dist/esm/icons/sun.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

exports.Badge = Badge;
exports.Button = Button;
exports.Card = Card;
exports.CardContent = CardContent;
exports.CardDescription = CardDescription;
exports.CardHeader = CardHeader;
exports.CardTitle = CardTitle;
exports.Input = Input;
exports.Label = Label;
exports.Textarea = Textarea;
exports.ThemeProvider = ThemeProvider;
exports.ThemeToggle = ThemeToggle;
exports.cn = cn;
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map