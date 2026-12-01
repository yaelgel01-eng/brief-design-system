import { createCn } from "cn/config"

/**
 * cn with the Figma text styles registered as font sizes, so that
 * `text-label-md` is not dropped when it sits next to `text-<color>`.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "heading-xl",
            "heading-lg",
            "heading-md",
            "body-lg",
            "body-md",
            "body-sm",
            "label-md",
            "label-regular",
            "label-strong",
            "label-link",
          ],
        },
      ],
    },
  },
})
