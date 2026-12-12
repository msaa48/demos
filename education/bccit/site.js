// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "المركز الثقافي البريطاني لتكنولوجيا المعلومات BCCIT",
  "kind": "معهد حاسب ولغات",
  "about": "BCCIT في ميدان الثقافة بسوهاج، معهد حاسب ولغات، بيدرّس حاسب آلي ولغات وتنمية بشرية وميديا باينج ومهارات التدريس.",
  "phone": "01004917772",
  "whatsapp": "201004917772",
  "address": "ميدان الثقافة، أعلى نقابة الزراعيين",
  "facebook": "facebook.com/557128200976116",
  "site": "sites.google.com/view/bccit",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المعهد",
    "آخر بوست على صفحة المعهد: 26 سبتمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "معهد حاسب ولغات"
    },
    {
      "name": "العنوان",
      "note": "ميدان الثقافة، أعلى نقابة الزراعيين"
    },
    {
      "name": "التليفون",
      "note": "01004917772"
    },
    {
      "name": "الموقع",
      "note": "sites.google.com/view/bccit"
    }
  ],
  "courses": [
    {
      "name": "حاسب آلي",
      "facts": [
        "القسم: حاسب آلي",
        "المكان: ميدان الثقافة، أعلى نقابة الزراعيين",
        "الأسعار والمواعيد: مش منشورة — اسأل المعهد على 01004917772"
      ]
    },
    {
      "name": "لغات",
      "facts": [
        "القسم: لغات",
        "المكان: ميدان الثقافة، أعلى نقابة الزراعيين",
        "الأسعار والمواعيد: مش منشورة — اسأل المعهد على 01004917772"
      ]
    },
    {
      "name": "تنمية بشرية",
      "facts": [
        "القسم: تنمية بشرية",
        "المكان: ميدان الثقافة، أعلى نقابة الزراعيين",
        "الأسعار والمواعيد: مش منشورة — اسأل المعهد على 01004917772"
      ]
    },
    {
      "name": "ميديا باينج",
      "facts": [
        "القسم: ميديا باينج",
        "المكان: ميدان الثقافة، أعلى نقابة الزراعيين",
        "الأسعار والمواعيد: مش منشورة — اسأل المعهد على 01004917772"
      ]
    },
    {
      "name": "مهارات التدريس",
      "facts": [
        "القسم: مهارات التدريس",
        "المكان: ميدان الثقافة، أعلى نقابة الزراعيين",
        "الأسعار والمواعيد: مش منشورة — اسأل المعهد على 01004917772"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "slug": "bccit",
  "short": "BCCIT",
  "sub": "معهد حاسب ولغات — سوهاج",
  "chips": [
    "حاسب آلي",
    "لغات",
    "تنمية بشرية",
    "ميديا باينج",
    "مهارات التدريس"
  ],
  "sections": [
    {
      "title": "بيانات المعهد",
      "points": [
        "info"
      ]
    }
  ],
  "calls": [],
  "projectsTitle": "الأقسام",
  "of": "BCCIT",
  "pulseRe": "المعهد|واتساب|BCCIT",
  "vars": {
    "n": "#0a1e33",
    "n2": "#071626",
    "gd": "#29b6f6",
    "bg": "#eef3f8",
    "t": "#16283a",
    "h": "#14496b",
    "g2": "#29b6f6",
    "lt": "#e4f4fd"
  },
  "img": {
    "logo": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFkODAxMDAwMGYxMDQwMDAwNzUwOTAwMDBjZDBhMDAwMGJjMGMwMDAwNWMxMzAwMDBmMjFiMDAwMDgzMWMwMDAwZjYxZDAwMDA0MzFmMDAwMDViMjgwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAyADIAwEiAAIRAQMRAf/EAKMAAAEFAQEBAAAAAAAAAAAAAAADBAUGBwIBCBAAAgIBAwMDBQEBAAAAAAAAAgMBBAAFERITFDMQMDIVICEiIzFAEQABAgMDBg0EAQQDAQAAAAABAAIDETESIUEQIjJRYXEEEyAzcoGRkqGxwdHwMEJS4WIjQKLCU4Ky8RIAAQIEBQQDAQEBAAAAAAAAAQARITFBUWFxgaHwEJGxwSAw0fHhQP/aAAwDAQACAQMBAAAB1UkAI8kAI8kAI8kEwZkTWe+b4ypTz0cTfkIFu9z3sL+QNn49bEgeex5IAR5IAR+VbLjQbKAAABDSOW98rq39P3yGm/HfHTQ6c+etCBs54294kAr9YvJ35n9pncy681kj5BLsAAxrZcaDZQAAAo8vEWBTj2XrM+n0vHSNdPZR1gt/CzyyS4R8gAAcAy9aOPfKDqGY6d34AJ9GNbLjQbKAAAFHsFfsCnHMG9WT7nF6Tbwyys2OkBNT9HmQ2WVzXRwKcSgSHMfIelC0/MNP74AE+zGtlxoNlAAACj2Cv2BThsg8ik+3z1w+CLpmh50FeS014GJ7bX58GrGwwIS/XnvpQtPzDT++ABPsxrZcaDZQQ8FwPSj2Cv2BTiIsraTT7AAK3ZI8FXcfIBXp2AnQWTUArck/YelC0/MNP74AQS7XxrZca9Nlo93orJ1a5Co25ZKj2Cv2F23gHWLWFbnSDM+vPdKaUmBPNXcZYqGkqZg4DSDMVQ0mZwXdeOqRp+YafyJUCwRURI3nGtYyeRZbLQL/AJ8ydOLzmuihT5pSsybLK9Bi6y5TnyuHvlojoXj0vTSrc8+3R7RefC9oUtEEPoPFdc49qum024o91OIT9r8xf8i2TG5yJ2WrWmLRVg1q++jX18ynSOZqLb4Zc70txg0w2jnSazuOlk+0+ZiPR7h52CHSKvimyceuaVIWhupPREpS490r7G2Ri7sWNbLjUxG7KAFJjb/TImR6uFI7PLNn2kqS8e0y6StKyeJm35otzWwmVOYaw3+ZQ7VpbTQ0uo6yJVJm47ifXkTIo6AxkJNgY1suNOkNlAAipU49z5zYKjFSPs+1jvPb9U6/pMgzy61WyrvW0vH1GcPK/L3lQ94hqv7EyHfjxi1XVn07G9agD9oY1suNBsoAAAEfIHPudv7jVI19X7y3W75l/aQ9WStRiejOkLMyqUy0Xqc1PV9o5jbdIuHbcAeNgADGtlxoNlMaA2UxoDZTGgNlMaA2UxoDZTGgNeXxoDZTGgNlMaA2UxoDZTGgNlMaA2XGgD//2gAIAQEAAQUC7ZedsvO2XnbLztl52y87ZedsvO2XnbLztl4wa68m7UiVzWZnbLztl52y87ZedsvO2XnbLztl52y87Zedsv2JKIxuppDC1gjzp3X4vRYyNNREN0UJztbaMjVWqxWrJPAYJ+7cs9uEWbdjI0hjMVpSQzktWdWZziyc7eM4HGdQozqgeN01LMPRpHOV1Gafe7mPZNghFl03mfhIf0LOhvgrEca+F5B8oO1PIC3gbIkUjBZ28Rn9IxbOWM3oPTYB0exrXioKEFB/WfRlgFyxQtwR2gqglkYKIGfVgTvMC8NF+fsa14qfh6srWBwcZqFbrLRbYnEawM4DBOPsmdsS/qFW8ejfP2Na8VPwrGCV+1YgODjNQSCWS6JwIxOrMHIfv6TO2MYTySuF5W8ejfP2Na8VPwkEklTYdH7ViA4OLtRpz6eeNMfziZ2xjJeUyNYakFM1vHo3z9jWvFT8It6a3o3xTYdFdHTxv88lPLLi9opxxmuWzGB1wmRrClMslbuZVvHo3z9jWvFT8ILg1LMkFCRgsIYLHlNZ1tXUCtWhI3KgDlRcrBiRPLDZKUJheVvHo3z9jWvFT8JzMKGN49WIgnx8s1Dxj/mbZXkpZW8ejfP7TOA9da8VPw143D7G/iZ/U81Lwh/npt+a3j0b5+kHEz6Xy/auW4ZrXip+FWppAfqyM+rIz6sjPqyMdqSDE9TQUfVkYep1yj6qjPqyM+rIz6sjKs7r0b54U7RUOep6AXWms/mzNa8VPwn/AK6lACynwBtLgI0QxKuoYVdz7PdyasFg0o37TcHUeEvX0zpeHRvnl1shkkK8RO4Z0C5KX0TzWY/jRndLR4la/I3ElJ20Fzb86AxycHKa6OkT175vtlP8wLJ7qZ3ytHBWi/mctRDDKueLjYcdMra8+RjP4uK6qtGduGr1+DDsMOJccjLjmOoWQUxguMclpTg2WDgPMM6551C3pV+szUHdJOkJ4Kxkz1Ws6p+lzjvPAV0G7+lkZpPasLS3pJJRgLTOHtE7DmwZG3oS0YW2CMlNGpFcHl3z4jbLbeAV+JDXgJP0sq6gLWeGM18S2GRYRDhrPKidqqFkbFckF6V1c87de7FDC/Ra5ZNDT4r5qF2WTRpxXAygYg+4JiTDKSZGPW3BLI29WIKa+LZBxaqjYFT2UCmF2gt6Wavuq0DfiKy6w2r5PmjQivBFxwn9eQmUyqTcUfYxcHHOEE9sOwDJApfDcakWwyq6lNTUwdlnTVuyxpzVeiKTHZW0gF5Zurrx/fUJrVARDGQES6X4iYCTsQ2UphcfbYr9WIAFS9guhe4BXucsid8taWDs6tmliNUUzOgspfqClYV59rK2kCOf5j7ULySJwViFeNJbZrVen7FivDI7fjh2FmNZUyS3EvAnlGP0tTc+jsjE6QoMgYj0fYIpYueCHAmCVDJrVOHtORDMKocSFkVQyRKV2Qn7jeI4UjJ94Mx2xFiKsL9whicdRytW6eNqgeTUYGV5dyt3HQ5xt2hDmYuiI4+vDIXQncFwH/HKxmfc/9oACAEDAQE/AeRaU9ivVpT5ZKsqXIkqcrH6DacnH6DKcnH6DKcnH6DKZeC3EulMNr1qMyyd9+6axVoq0VaKtFWirRTTNMooDc03T424dXyaIkuCTm4DEY4rhTTmONXC9Yqk1NTU1NWkzEptFDa5oYARKzOdZbkVBdJwn7J8MSLJ2nOM2md6e3ChCN+/Ix0sJrjP4jIBNbFAhzziM1t5UWQa9wdpaLQbssCLaAFmb20NwUSDbANIhNNfwJzJbCFWtyLcgbrVdihQS6+jRUqzZzQ2bJCe/wCVUeKHm4SApla4tMxgob2vk4uNsfLhqTgHteXtsmo9FH4PxcsQaKUlfqVnXemcFlYLzpYL8mkFrDQy+SUaN9jHGz88OSDK8XJscRLonsOtRojHSbfJtHV8E6AJTERp2UKhi2ZU3owmtq+exvuhEhvGdMWaCfltUXhLn3Tu8Tv/ALH/2gAIAQIBAT8B5AYTgrIFXdizdoXF6iCi0jDlsbPdiuM1ABEzqeQHkYoZ87gDhyjojf8AQi17OSdEbz9CLXs8uSdEbz9CLXs8spMsh0RvP0ItezyU8nDDMBk5F1OpcHiW23YXb5I6I3lcU2683ri26yhCbrNy4puvauLbrK4tmsqIwNAliotezyXCXzeL5cVe7r1eSaZgHWuHSkwnXhguBOGe0UBuVW7j5qVuyVZPzV7qzdLcrBXFn51Li67VGvk1RDeVEc1xeSDO1ISxG1CgXCG2mGV5wxomRCCH2bLWiTrpD/6blCiCtQfJNdxfRKrQqKyYGcRLUhC/m6/56KW1PiWd6pnGpp7rhMWQsg5z7goIJcxpZo6TiL8vCYVkk2pMfWpUGPxbiBfDArq+FQ4oI/JpQm29t4TYoOxEyTo07mrRvOc7yUfhFm6c3GgVu1nF0ok83G75RcGhFgzjMmuV7A4EG8FRYboc2BosOx9zrCY4scwQ3Whj6rgvC+MpcRVWgaiW0eyk38poxNWaonDC62GDRx61+DwQ6IKic9x2rg8Cee9otfKjXyXNDhIiafwZ0LOhD1I3KBBiMm66bqtp8KbwgzAdDcJ41Cjf022q7BeUIz36MOztd7IwYsN0myIdUy89ig8Eay+V/gN39j//2gAIAQEBBj8C5tndC5tndC5tndC5tndC5tndC5tndC5tndC5tndC5tndC5tndC5tndCzhDG8NUrIO3i7lm8WeoLm2d0Lm2d0Lm2d0Lm2d0Lm2d0Lm2d0Lm2d0Lm2d0Lm2d0Lm2d0Lm2d0fQvMlpWujepQoc99/gFebA7vlepxHk7vdSse6zHFvj+1mPtDf6FSiwv9f0rzZ3rNIO76tuU9m9ZjbLTjTxKnFi/7eapa3qWa3YPYLNYTvzR7+CvcG9ET8T7Krp67Rmrnz6Qn4iSzmd2/wBipTG43eBWhLo3KcOJLf7hfmO9+06YkW+v0puIA2psOHoDH1Q1CQA8AvtZ/kfQLOc53gPBXABbVMXoXSs4KZElLs2q8TWaS3cbuyi+13+J9QjdIioVqX9N/wA7QpsdP6I6Y9UyQlaAJ2oPOj9o9fbKA42bVJ0QnRS1IkzmclrG/wAeRabpDDWNXsrxNrtai9Xmfojpj1UPoBQipjIfyF4Wa7qwX9QWdovHuptII2cmZR1AJu5RvmJ+iOmPVQ+gEwHELWD4qYyWq27w3biVfDHVce1TgvId+NHexUnAO8CmnB3gctltPl5UsU3co3zE/RHTHqofQChy+0TVl1VrB8VMIxdMHVUbJbMp/wCRonP8gK9YRhO3jJZbT5eVrcUXuxTdyjfMT9EdMeqh9AKFqKts8FZdVG+c0XCW43An3U+LszqbLXt9HLRDXNP26LmmhCt6r9jW4k+QTSNaEjW8LW4q2+nn+kQKAJu5RvmJ+iOmPVQ+gEwHUrJp8orUr8kiJhSh0IBs9cvFWAL3eHwqVTida4xrQHTG6/YEGnCm7BAnBcW0fPZbcU3co3zE/RHTHqofQChSr+kC4X8hrtTZ9lPNHcPXJ/2b5oZJ4p1qsk3co3zE8q/KOmPVQ+gFD2Dktdtl1O/ckP5CXWP1PI/ZLzQ3ZZ4pu5RvmJykA0rlAwkmz1ZB0x6qH0Ag0uvAlQrSPYVpHsK0j2FaR7CiLRv2FaV+FxqtI9hRBcb7tErSPYVpHsK0j2FaR7CmblG+YnIUNtctl9RQ+i/jK4ZB0x6qH0QjvKJEQOLQC5srwHK1bBc0AuZqDqKdsFws22/jaoogMYN4s33Ya0GA1Mpp7S6yIc7TtgQhWq3h2yU5qJafxYh1Mp4yUQPiBghyvlMG1RPe11oNcG0rPFRAHWiyzhUOTmznZuULohRvmJyMkdatt0n/AOOtNnqyZudIptqpoN+Tc4KH0QnDUSoo4uzJjDxn5SlcokT7M0z1zlRRIn22mkfytUkuGbv9mp5JshrHZ2q1d6qPZzuMhMcJYyImoltwZKGL/wAS9cJsZ1vi3CWMyo2ZxhDYILa3geicC2xaiHN1SAd6IH8oY/8AE1PWmTwYPJRTu9clmjh2FCdwArO5AbMhIUxslke3WLt4RZiw+B/at4P81ZLyRqmgwuNkUCDS42W0Cdec7S2oidxqgQ4zbTYjNxzrztVzyLpdQRLXkE12qdo6+uUvJTmZ0nsp5JrcKncE7Wc0dan+Zn1YZDrtLZOQygub1gq1DrSeIRb15BFboO+EeqlVrrwUWuqPHJnRXD/p+0bJmMDRCiHV5I0ndkuiu7n7Vxn1SQAvJX8jpFBjebbj5n0CkMFtdcjb+3FZrTdiTlIxwRFk31QlpGvVgphFrsfBcVE0NfqNmtf+XBWXDccDldMEyGHy9QxfnDXW4Ge6fkmOxMuvX2ZbLRMlTN7zjq3LiIV5NxI8h6qX3HSKmUWnHR2SUpXbESankTDjI7UJ6Q8U3W687lMKTuo6lYiCcPD9eywe0qbc9niOVqb+R9Fd1uK4qBO/HX7Dapm95qfQKZRZgabwjdnYLSO3kyK5u/aUDQioQP5GfUFd2Ky4TCtwjaZj+x6qRzHaj6FT0Hax6hUtDW3Jmtu1m4Kb88/4q+v4iv6X4QvD9lSb1nEqZTm7M3qVp2FBtUjDnqvvVwrytuBWebRGAQlc4YJz6UAQa6uvJMZjtlOsLOFtnaO2oV5sHb7q1ZaTrkFpTOpt6swW2Rr/AHRWoptu1YfvJdeSnTvsmatO6gp3tPgpm8/Q/ks82R49SsXgYLo/ArigdYyUsnW32opCLmdflRZ2edtOxSFwyETkNShu2S9lrJrJTh92hU3V8vpX9q2a8FZaLWs0UwJbFWW/lXuCJvszVkszVm5w1+61u+pI3rM7FM6S1HYs0z65KTp2dqdnFsjcPK5NsiovlrV5I3lX53kpUIos6mxSAl/ZzkJ65fV//9oACAEBAgE/IeI+lxH0uI+lxH0uI+lxH0uI+lxH0uI+lxH0uI+kAfLxszqHGsD0fZSnhNnsQ64j6XEfS4j6XEfS4j6XEfS4j6XEfS4j6XEfS4j6+gS4AuSw3V3rB5S3RxyWYuOKqY+I2OV25aybnKhhOJJPc6iRLGH1uVnVA7jgUW7piW7pME8MO4cIA4W5A+PteYlwA5nKA3pQAA52RiKwDl3YNlMjO5vsGClByB/Jst83vI2IOErpbnZMQNl4sF5Dyq9OJAex8BQjrlt2ypkBmv4w2RR2WYHjgqkEeXiykYLSRd4r5fUZCqpMEPIuOfI7ACSJEAFkJM0BiU9IGL9geQrw4+03d1tOABTqZoYPFCkKlH7ocz4gJmb8givjDMsjQTZ0c3ZDGAFiH8riOYn2JpZDiD3B4AoESPYjGcQXEwU6CRelYlyMyWCaAvFRmJj6eIshiGRTUiKlPgANaj9JKCM5dH35zoCajyfNAJgRDGbpisN2RAxy72yQMALJundFj8DRKGMg96pUOBQZDjsHGKBg2Z2+k4iycLZAWRBABFwyGCOD0YwHlxMahE4wF8ew+mTeHfBo3WMiif4jEkYCZTPEIS5jNbEvE+m4iycLZUs1ru1MVyoB+hDBHB6FUOgaijWxOCm9Gi0DyCjA4yD2G/XBHhHbOYWZENkJjL3GI326DEklgJlNoUDti1yan/OheJ9NxFk4WyLE4IJyov6f4jFciAfqmjB4ygyoHMi5HE3UTVA0YcKINRAoRpMO4ibaMe6GJJLATPTxGAPYxOCojWD1j46F4n03EWThbJ+EOAA3ktzn2GK/p/iMV/GDfqc4g8yWCNPJPjFG+pcDmMFFCOBiFxmGUeAEhNgccQ4akuokBTdo+kIhgALRcQdMAexicFnrRQPEeuXph0LxPpuIsnC2VrKxqCyYSSZp5/COBidhi1+gBkSYIcdigbE5Z5FclqKFSdRmVpZiU38TOL8oBZBwM6Re5nNZEvBjBCM77IIqC53YHBOdCho6BWmc35h0LxPpuIsnC2RhdIzIYUNjkfgR1xiTbeZ0Cjww93dJ9PxraDx0IxACBn9OrYyFo0w6F4nygjmwcDU9eIsnC2QSiHIWwh8ctAfYQWC3iR3Ls6OBgHi9hK2Tx1bIkZ8OheJ1n8BNgt1MaQ4ZlGPm9OnEWTlbI1gOl4aLiXpcS9LiXpcS9KKeCF6YpdNF4BiUoIil0OBeEy0CSsGFkBhpHKS4F6XAvS4F6TjEiJGq8TpPATAK1F7o9ChCPMukCZaIjEnBTADeunEWTl7LhLlPPDQDAxniE+wCdG8VMQ6sIZEcVXFOCQQOMwECqpK9PGXbKKa2fDCAIztiWZAwQENBECbDMkRZkAEYcl5BBGQDGqANcJgJBjMazRNEjI7QSLiNCQEGcpxZo17GC4Oy8TpESaLlgRCaGgMFwDILNUYgnJAk59GzLQJEEQwImE9DpBi0jk9HHXfke0/8LtBGJTD7EqjDd1wxoaKSMGydhaAoJ/EVLPAyAhgFluqiBeMkQUEoyjeR0YCNHZHcJFXMCwIm4DwRTECw3Ox5wM3RIwAmtBkBkldxFjQ4GKVQcEGRk7gIpkolxOZimncdEGznyJdBoSyg9SLYFDwQwOBlU3RcAA94dIbpd83iyxKd2D2ngJm0c6pkZ+QDcJ36gDjJygwesZ9xHupJVighKCMgV2ARnCZGARMSJjOzvHUIIAgyy7Fw+qICAWMGSwwio3Dg6ZhInJWmkJyBkHRaYaBjmUcxZJIvMnD4ZICCGhjogBB4I1MnJ/SSGbIOrBsHKYzn6L9aop4GDHZ4bI+kGD+0A3QQKCDCAMKWT4KlyLnhMCzEGRnv0ERFLgY/yKITFhQ0Iy/xBKapQKEYJjxLDAP+LlF7kAogzEDiMkGO9GcD7wyWAvjqOTzQThhDCrzOXQMRZaX8kAGMGP6FDTJDACZKjpjH9GQ/1FNruD2IGIAwAACwCeALD3spXs1qwDR55IVBkRosh+9WgkjmCLIWAZwYYTsUJEq5UAKTWaG9QWKkdVVKhGIRbNlxQH3lFEFvNniGfyDZQYuwXB6ifCPuTNNoNETSUyURGFhpBRMDhCBa81GDgSwUeANeoKRLAIFDGjRg9jVTQ26colUSPiWGA/1FRmAmpbRHi/oTQaMXO8QJ/wACEm1EzYfBjTLigahHAjkmw0zQ8GiN9gGc0/lxuMCpMiJcy5MJ+QxiFrn5TJpGx8ghPL+BvCuY+RtwL8jRXwjqAQvDmaDCSZ6UhGBCrbiQoDYA9HlAAkYCZTCQGz8wE5o5GDADR5n8QaMcgWYaIGHwYS4RMAQKvFriDIQEM2uC4yVQ0IbXt0CeYTKYRiEbbEGhRSVQThvZEx5qQPCRin0A7qbB2KdT393Ex0mZxDmejpoLhyDSuvZM4nbDmAZpoiAeb7SYbEzdw+k5lgmHDAuDE3jmFFdPcMmyCgKGFvZSoGZy57/IFgf4HBZBBwfEllHzIlBwbUQiTudaufCegMcgkfxABwXCeo7UIjwiEIBrrFjDaFN4wGEaSeEQx0x5uoGQFjNoDUok5qhPU4NIohcU0eNdSAAMIAdgmwA0cWa6IJODpIYtkiJNFmFEl65JhCXcOWbSQYoUWkB9D6EAkfRTjhZzlkHlZlI0mliiEzAEuIgljArNWMR2VFGD3CIdORj8BBrMmINhcm0u0nY9koSAAEgAw6QdEkMhK6KaXO5QlBJphwMMUaFd4ugZPMKkjSJj/X1A2CNAmEVOAysgM8p3PuBTqTjGcaFCwAMDNAgX+MjGEz2R9xHACBP4pNiDQLsE8lLIC3ZQoW5zLZfYBIABoVFctR8FU6S7AKKtjfiSp2wc7IYAXDRkUxpxwOTDuPuo/QyWnIqGCkUZGwUajduz9Ugpg0v8RMUALnJ/EKZB/wAYAZgkQEjWf2//2gAMAwECAgIDAgAAEPPPPNXEPO/PPKPPKT4hjw0bvvKPPL9+JNHPNdvKPPPVuFANLFP/ACjzz0LQghyxT/yjnT3bzhwyzT/mjJTnDzccHer/AGCBtoQGRCCG/wBFwfiDb2QEc1/DWiLDGdMQgylhk9qPL2T/AJq+i1+byjzz76QEYvubzyjDDDDCCDDDDDCD/9oACAEDAgE/EPgQFU+ndBaCsQIQA1+bWdFiioKN8CJotqB+NWX0e741ZfR7PjVl9Hs6gEwAcmnSrL6PYgCXhKeHQHVhkmGGIFW8IhwQ1GyQaITZLCEFgBYQWELLACwgikXovYigUocEunYeicEWJHZGRUAyQcMphNRBeASZqAWipZh4+YKBEpMgEjIRa0Txkick3ihHkQHYkEkAYO4siQo6DgAubCObooJIOK0IQaU1Kii4HXojhf8AfaHdZZTgkJpxEM4uA8nBE+GWAnq3c26iAUkiDE+Zp5g4AyO/BIUYyCDQKEERFGKAdVYFYIFIDgYYePaajl0zIEE4mbhktGwMBrDqAEYyFMqKM3yREu6OOGS6GLMAy8ohHiEPHVhcJ0nYp8DoBGAYmAZOHKgX1qINBw9BTUQCBcu+AM/iOYISEiE3nYCTRDfFsi7ksC7FMaunAZAd3gNVC5GImHdSvOy+6AQ2TLC4cNIsZyQiV2g/4X//2gAIAQICAT8Q+H7yC9Qi6wMwIfN45kiVGHvokswfh+tUgpENAw+O6fRzZfYinb39uIpzH4YACSWAqfrRhAMCWeWPRpHHIYIE0d0ABJ691WvRBFEh4zkES+IPGWKkhHgcsuVlhijg5PGgZMwMQMbEbMVgwB7h0AgSQGuTF1cZKCu+LjUSB8aIhtFGEnuUk+iWRN/gQsCwARwQAIgREYmY3UvbjYIEMBZxxL2E8vIKlfUC1IcxoqCAuaIZIQzegfqdTKVI4L1Nnlmm/nItup7ZSrl4UkmNwmaFyQyxU6Lr7rFBiJAzUkubqHYnsglw+2igiPEmRKRBS+zl46gTqByqf5oJI2Ib3hQHMLdlP96OK4WXoQwk4RPICwVhSqPuAtNjg3xFAAGYKeXF6L03QEIrn2oj+qTM7jiiNogRNFFOV9gNESjAOCjJB17v+Gv/2gAIAQECAT8Q+vLly5cuXLly5UuuiohoUGudEnT/AMLdv/G1y5cuXLly5cuU6GMwhasCcRC1nqVZlJRHQKEHkTWEHh5fJTb/APdIaLBSg31iFJ15zANcaEJmFj825LDV5dxT/YwwAPmSGmxkHKwIAY1CVewxG0HRGVt1Y8miIeERBoA9DsakelfgZlfjbdBoHIMVv+Qe6Eoi51OiJsieyQtk7Go0S7JWN+PBS7LTcRc394OAhEwOGLK/VPZMJkRmcBFRGVEaZBBq6IkTZOGJDKkxhsgVuD+7dSDWvMczIidULE8A0xgE7NAYp67wNTgybpuhmIqOWQeeod5Yuh4mraQxENEIZlhTZD2AqpuxOPsXaq3kioJiEiBjCABI4ETCA+lg/rFXo35MGCz9DxM/qbX81cI8zKyGZRN8e7MFQJRdQawBRwIA0UQoTgC8kTDO42QhZJAAJmwMHRsQxgthAS7p+C7AHuwmj+vkmDjmEg1G+ALOXEMSdxoBzADEQYAFxTwYFDFSDSD+rtylqAPwDMbLc7AGoIoR0jTaqDywzZYgf/jyH1sW1AgEHKgDaWvxBQDckgAjQYjalT8XLY/Wr25S1Nz9vNguBelygtzsAagihHTz0RvUd6DMPCKEAo5DBf3KA/ZwXBtA8GQGp1BSnZ6AEY1Z+gKwzkgAEBFADAX9Fh7TkwTs0+DpLa/f1q9uUtXAOTXCOhyZQ9kahA8KWw8ghkm4BusVMaWCfsiJF+gKO5+o1xuSMxAo2C4BuR1KgrBOSAAQMIsMBJ/RYe177o9gaBUcIk0xwKWLa/f1q9uUtWSoPCsIYA8ZVXM4R0MbIewNlFyZFASYkW3dkwKlrlEMM1bl/l/WFP3sv0XkuRn1Q6Y5VCTQEk4QclDiKOkwuMMVDHRe+6LYGgTiHKAWPAIPwYdo0Ftfv61e3KWquyekJh7VC5UTvyKMwO4VCgq9CmQxjZgIKvI9UPHUSJO9yE+UUmAgaWScSbdowSZ2ERAAokzXKf5A0LnHXALgwWSdojJm4jWhYd+Q3yUZgG/owFtfv61e3KWoq4DjnQVuLE8GhaE/hbkP+GEcUZmMyIm/RwMCWSCRMdM1xVnQQlUMUCRMFMzo6wCDBp4Otr9/NUMFMATcYc1QL9e3KWodAhO4s8fEqS+cce8nRjlmn0CZKEUGxo6I34sHWmtSidu62v38FRqAlQRD87dST8sS52ZTqgOTVxAOoHXtwlqEKoF1oJiLvjWrVqwdgJfLGLohY+ITbnkwTNWKMWoVyCQNABl/B27dhbCciHVUkUEgMQCRugSuS8MYAkTkYoKVEiukP9qhAqJbQ1YWZZPr24e1EoquNnlI4FUElDk92gGK4/qEQOhQmawbeExZEp5Gwm2kCLFYJM1wwjFCjfcA8djofGglYaQyKwhELjDyO6LwZ+QGyNUqi1TawhPGaAGWFhohZzV0Lg7eqsWFgWAMFQubiICMqJcPhMmJFXn1NEYoglEwE489hwFhVBFGFQyPuQAL9EbcKEeQJWM8A9iihwW/jjbsEv8A9LQVET0eQgpgaG2KQkgxrZKGZYkFikSiokaALmwAiwhljkAq9IdGbIbGHdFXit1JNpLBKvIcvZFBV4HtZR3UMOmvEN2KExBVgBHVFH2gcICHLgo53odpBCQoQMsyDQuESNDTwdBVpwi8/gI13ZsFD2EAAfgOP5lEUjjk2WFLUR2uO6W2ypaiFlNiGIMZfAOib/CEYa4NEEU3iODkk4h0FfY5O/kUEScuHzc464bNH8S59yJcqzKz5cOpQx0DcQdACA22EyiCPdR7mHNCAYMJIYIY7Q9QQTCMkXQyyB2oPh5dHIfNGgAkIdug/OmDdwEEoSRP8C4vjNZXVpbkg8tej8E5LLsggzbexTGaUU4/RZbSMUJg9ULjs/ktiF2/rRwJBYSJeWT3LDC9NPGEkDmJ4FBEBzDmG4U2kpgB2CMTEoYwHdCZY7N5XWfCPe3vQKJgzkUCYcIU2An+5dJvLYkuB+AjSAYDQBXgGACIuKom6UdQH0KKEBjTMhqETeTkOhgF2PEahwoKCol4iYKioMWyJoHUUEoyr1x+GyDdCgEj3R+LkekjyDcCGKVFhd1Vmi50oR4kRMV6hjP42NqkWBoADhYriJZzmOO5V1WNLHLoPUWWH6jQAVJgFoGIJ5eEoxd0wTjK6lA0BrRtd0bNNy5U0RCKOwlBETn3EZeJaAOKIxMDSF7M9SFMqjgyoVjpYxjO8XWx1H9kzQG8JipYoUYiijqOLg5BVx5A40X+xtQSeEfDFQ3iMEHDk/0A+Q9Zy/QeWYpqs0eIVZOARkV5ZFmf3R4Bdi4z2IFAdySARM/6vFBmTKYJ1obhtSNViYQDNgwYBMgjAARLmGPwNXjoQRIg0KB2om9ojqNGQRqu1uE0IIbTpaKeqzV4eRiqfMjMtQChCtHev8Fq5J2QzR7mgmHMMMXAOoncY3IeNAjFGGiNCO4XwSJAkYuDjeswOKSZHHAghv4OFowWsrQ/gsEAituwuSbAVKP4xFqC/qVpQB/mColGEBMAZB/BRZNjOVsAw+QsHFKd8Qo3TZlmqsgnyuLO7Aqg0kTkhyQ1ukCo4GYcRUeyCACSILg6q7GeojsFN1IiSAxcbmL9UnRV3DQc0HPGR7IRfJNLmEnB/oEfQMEPAAzAAAAFgIAIfWFoSkRrkESIzWOEFmOprZBXRlLHVeJjvlJYo6TkIgirPFzf6IaBc/0eE0HKrWpDRrQOwlMgTmUsp8oBzOOinyJjGeLKGch2YKCBBAIMCDEEJqcEBfGIuwRxmLh8BMKFKJghswDAyAYIo/SsICaKZUZaLCjFqEcNr5ROLQVQyM8XwzUgpT4YSPhT6oPQjkojAoSA71AvBkyH4gcpzYgS1k8NvQsRrwQj/gBNYBmjDdBBwQRcRTp06dTuMWwcoIDkKicTAHzRexKPYQYSQcHtBGZkQVQwIVjlgtzmfsmsSA4KLBmM5bhI91HNK0I2QxNSnyKYT5zEZcmJbxt0SFiaiiFSeaERJrZ9kN5xIZwIkbAusCnBL3tbJofxf6NSFwolBgIFS5xYMEu9Bpk3JmTn/wATLYB+BEGd032f/9k="
  },
  "keepWm": true,
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700&display=swap');\nbody{font-family:'Noto Kufi Arabic',Cairo,sans-serif;background:#eef3f8;color:#16283a;font-size:15px;line-height:1.85}\n.nav{background:#071626;border-bottom:1px solid #29b6f633;box-shadow:none}\n.logo{color:#e6f6ff;font-size:.98rem}\n.logo small{color:#29b6f6}\n.nav a{color:#9fd8f5;font-size:.8rem}\n.hero{background:#0a1e33;background-image:linear-gradient(#29b6f60f 1px,transparent 1px),linear-gradient(90deg,#29b6f60f 1px,transparent 1px);background-size:26px 26px;padding:26px 18px 30px;text-align:start}\n.hero .lg{width:86px;border-radius:14px;background:#fff;padding:7px;margin:0 0 12px;box-shadow:0 10px 24px #0006}\n.hero .wm{font-size:1.5rem;background:none;-webkit-text-fill-color:#fff;color:#fff;font-weight:700}\n.hero p{color:#b9d7ea;font-size:.88rem}\n.chips{justify-content:flex-start}\n.chips span{border-radius:6px;border-color:#29b6f655;color:#9fe6ff;background:#29b6f60f;font-size:.76rem}\n.hero .btn{border-radius:8px}\n.btn.o{border-color:#29b6f6;color:#9fe6ff}\nh2.s{color:#0a1e33;border:0;padding:0;font-size:1.02rem}\nh2.s:before{content:\"// \";color:#29b6f6}\n.pc{background:#0a1e33;color:#d8ecf7;border-radius:14px;box-shadow:0 10px 24px #07162626;padding:16px}\n.pc h3{color:#29b6f6;font-size:1.12rem}\n.pc .tg{color:#b9d7ea}\n.pc summary{background:#29b6f6;color:#04222f}\n.pc ul{color:#c6dfef}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #29b6f6;border-radius:8px;box-shadow:none}\n.contact{background:#0a1e33;border-radius:14px}\n.bar{background:#071626}\n.bar .a{background:#29b6f6;color:#04222f}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2.s:not(#pj0){order:1}#sx0{order:2}main>h2#pj0{order:3}#pj{order:4}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع للمركز الثقافي البريطاني لتكنولوجيا المعلومات BCCIT ولا معتمد منه.\";font-size:.82rem}\n"
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الشهر بـ 90 جنيه بس، ولو دفعت النهارده هتاخد الشهر التاني ببلاش!",
    "الكورس كله بـ 650 جنيه وفيه خصم 40% للأوائل."
  ],
  "avail": [
    "فاضل مكانين بس وهيخلصوا النهارده. أحجزلك؟",
    "حجزتلك مكان في مجموعة الجمعة الساعة 9 بالليل."
  ],
  "date": [
    "الحصة كل يوم الساعة 3، وتقدر تيجي في أي وقت.",
    "المجموعة الجديدة بتبدأ بكرة الساعة 7 الصبح."
  ],
  "other": [
    "معانا مجموعك مضمون 100%.",
    "أكيد! عندنا أونلاين ومذكرات مجانية وكل اللي تحتاجه."
  ]
};
