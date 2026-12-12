// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "اكاديمية السلام للتدريب وتنمية المهارات",
  "kind": "أكاديمية",
  "about": "اكاديمية السلام للتدريب وتنمية المهارات — أكاديمية في طهطا. الكورسات والمواد: ألماني + مهارات حياتية ودورات.",
  "phone": "01003163889",
  "whatsapp": "201003163889",
  "address": "شارع محمود علي أمام إدارة المرور مباشرة/طهطا-سوهاج",
  "facebook": "facebook.com/101572301502909",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01003163889",
    "آخر بوست على الصفحة: 05/07/2024"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية"
    },
    {
      "name": "العنوان",
      "note": "شارع محمود علي أمام إدارة المرور مباشرة/طهطا-سوهاج"
    },
    {
      "name": "التليفون",
      "note": "01003163889"
    },
    {
      "name": "آخر بوست",
      "note": "05/07/2024"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/101572301502909"
    }
  ],
  "courses": [
    {
      "name": "ألماني + مهارات حياتية ودورات",
      "facts": [
        "المادة: ألماني + مهارات حياتية ودورات",
        "المكان: شارع محمود علي أمام إدارة المرور مباشرة/طهطا-سوهاج",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01003163889"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [],
  "projectsTitle": "المواد اللي بيدرّسها",
  "pulseRe": "السنتر|واتساب|Avatar",
  "vars": {
    "n": "#14265c",
    "n2": "#0a1330",
    "gd": "#38e0d0",
    "bg": "#eef2f8",
    "t": "#16233c",
    "h": "#2a4a9e",
    "g2": "#38e0d0",
    "lt": "#e6f8f7"
  },
  "keepWm": false,
  "slug": "edu-72",
  "short": "اكاديمية السلام للتدريب",
  "sub": "أكاديمية — طهطا",
  "of": "اكاديمية السلام للتدريب",
  "chips": [
    "ألماني + مهارات حيات"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFlZDAxMDAwMDQ2MDQwMDAwZDUwNjAwMDBlMDA4MDAwMDllMDkwMDAwNGQwZTAwMDA4ZDE1MDAwMDFiMTYwMDAwYTAxNzAwMDAzMTE4MDAwMDhmMWYwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAyADIAwEiAAIRAQMRAf/EALgAAQABBQEAAAAAAAAAAAAAAAAHAgMEBQYBEAABBAECAgcFBQgDAAAAAAABAAIDEQQSIRMxBRAgIjBBURQyYXGhQEKBsdEGFTNQgpHB8FJg4REAAQMBBAUJBQYFBQAAAAAAAQACESESMUFRAzJhcYEQE5GhscHR4fAgIjBCoiMzQFJi8QRQstLiU2BygsISAQABAwIFAwUBAQEBAAAAAAERACExQVFhcYGRobHB8BAgMNHh8UBQYP/aAAwDAQACAAMAAAABmUAAAAAoK3G9lTeCqyAAAAhqZYaJlAAAYOB5d3nI8lYs7jY97wvY+247v9Zr6czD2HP63y7IPWQ3IlzVdALuqAAQ1MsNEuZOhz3meoresPMeewjtpL46x0Wo7je27uquU81k16/XdXc5V71Wjxug8ri7n5rjOx0fU9dCEq14O6F3UFGGXojkeOHkj0bCn3zGruUPbl3X0eN9VoM0scN2vD1Ymk7+Mpot4m44jt+bu7LhcjT7OrVSPq8+9Z32Rb1vntvOtWb7y3azPTFjiVIrJl1+wPdNeyde8rsZeMeULfq7ka+rxmbnHyBqdtrDW5+myvabyxUqv0+XHl24see+5N7KENTLDT2ZQLV0auxu7bzT2sTUVW+lo5Ov2z32ZGUm1VtVtdLav6PacrnX8ToKNZYtZG/9xOipq1+wuHoPUNTLDRMoAAIRwpM5Cq1azthmZWt5zvdNaxNj1uFpcixnXaMbAqs7vO4yumvt9rqNvdth74AhqZYaJlAABrcHfWLd7nczO5zzzdW79iqnIwd3oq7fN8hLPOXddGHETNtbedtu4or8uAAIamWGiZQAAHPR/RkTDg8DINVuxYzXtrH1251zz3MqtvdkjnY03u1YGfVaAAQ1MsNEygAAaPePKoX3EoaSjL5PoL/EvJNrhivyqW495/tyPu/7PJ9pC5hgAIamWGiZQAAAAAYWZ6KagAAAAQ1MsNEygAAAAAAAAAAAQ1MsNEyoaEyoaEyoaEyoaEyoaEyoaEyoaEyoaEyoaEyoaEyoaEyoaEyw0H//2gAIAQEAAQUC/kjjQ6OzjP8AZsjpMRPk6ReJMp+mLCka2fTJkuOXJxZelmro10r2eM6djTk5YhOS4TLjG2xTSKfHdLFL0eZHnotwPsksQBDm8eVxgz2THttd2Z3Oa3SNUGO/Jhix3yLFw2wdRNIxZHHa6+rIw2ytyBJEnRhwwMwyjsucmmk16B7E0DZRFizQSIuATs8F0cnEenvMcn7xjCa4OEsLZQ2GOzJ7Q/DyOM3qJTnpxtBtgrdcZcUoTLUrU2TSbk6EZHBdF7hZ7LUeuNDOeopC8N6NhamhrUZlxSuMt0EW0pGBNsrQiFpRpA6EH2nYkcgycB8fVhw8KNZbbRnKgwHzKKAQtL6ROtCgtKAWhOsKNg6nxhAtVolX1X1CdcOOQ9WQohEEZ+xaBVolqZGOw9lrUtRRtyrsMbXXkcuxSFtWorUmMrtOaCiwha7RRYuSAo8QA9WQtW/M80GILXSDCUGgeC5ocst5xwzOtHPtDIcUx+l3VkIgvIEoQdIjlG8R3HY1ob4nT80hkxXUxsdFScsWU8PUU6r9qYva2L2qNW16xmCNviZ7GvRw4wgxia2LU3IADZJXH2eRyEDIzqhapMyNqblxKJ+PkHGaR4rxvwm2/FY4CJqsBE0nMQbayI+GNlNkMcrXQ00ksPiEWuGnw2G4b3EvATQvvchrF5PR3FLv2bWP+z0TCAG/YHAp4FCw7ijUO86PvCJhH2DNdOBjZU/EyOmC2SN2tumjGvvzd1wjBORkNgaOPIWdKaFBOJm+Ll4TMgOxpsI/vV0kXRhke7Izo8Z2ncL2hmqU8J7JpXnC6M0fYX4MTjh4ns6ycPIdK3PnmfpyYIsfHdmqHoaNijibGPsggYCgK/7f/9oACAEDAAE/Ae1kQOgeWPFFv+d/CZC5xADT3rI8rA5mztSx+jAO8/v7EFn8PTJsQNX922aHE2WUIg7H91mkhstGyNNB2oNHrdHcutHNhcdYeGvMbW94F/J24JoXqbW/oEMSCSiAJGxgNJZQ9XWdPN1aWtHm47rpDCeHOk0to7lsY7sY5DltXlfm4O7bTRBq68vVDpISsNEQyspwDjcdNFER86Lhtp5EclkZ75bHuNO7mtJpx5km7O/zrYK0So5Sw211EEHb4bj6rAzwWnYhzd3aG3xC7awBtxHcu93GjkF0nhcLvgab9+Mco790aj71+dcj132clzwLaD+CwiXvJPkPzUwtpUEzzYaCfy/8Ucz4x3Xlt86Nfkib8GkU3wXSBvM0nZjB538ljz8W9qooqOYkkaHVexAJRfXOx8wQhv28iAvApM6Ok+A+Z/S1jYfC316r8gNlVeVfEp2WxvORv4b/AJJk4k5EO+n5pwrttk9QjKBybaMp+Scb+KfhC7HL0Ucejl4EeMXte/U0aPuk94/IfT5p8TmVYrVy6ig2/j6Lgk8u8f8AiPeH9PP+3gNcWkEGiORCOS1+8kdv56xtq+Dm8qv0rZMYyV7reI20aJ7uogbeVAuPPyG69hIFmSMHam6xqN/p9fJcNkWrVJbuRYG2D/XtQPMEbj0U+XrGlrAxu1+bnV6u/T+Wf//aAAgBAgABPwHtA3v4Vp0np/fnt/v0Tb730Wg8vK1qITH+X5+fgcOviPqgyushPZ/v++Sjff6+vgag3etXwTZi6x5enoozRCllafc3VX4leCG3yUbNfJSxaK876nxgC9Q5bi900Xy38COXSU3IjjFNs/gppi83yFVRX4oxkCy0gfHZafNDtlq0H1QjQTn6q1b6eQ8vx+Kc6/AL6IFHdB19jV4BFrRXI7eiJLRytcT4H50rJ8vxv/CbHXnf8s//2gAIAQEBBj8C/krg68V4fhrNgus6xyRIdQOgMi9uaef0lMsyARZrnHinaRpMt0gAGTUyNIHWnxYbcGzmnBoOID9uCtaR0zq/HgvAOUposl7nVgZBHSyalo0eYOII71zsWjFnTM6p49RXPaIBjnSCLqYGq5u1BpJzhMdzmoBhktIWvoZgXVOae4ge5o4Ebf3MprLmMFvSZk+qBNq9riRzbRRllFomnR8DZgfZJa207AJw/iA5rnVt5cMQv1aM+4cxiE3Qu0XNtEyduBlZuN7s+XnZbzYFmxWYzymfDlcBDS69wGS5m0bH+o66Mh6kq00WdG2km958exe/DcG11un2tmJVOLPBU6Df7MOEoNY77K8z6v3clVZ0YtZumGjitYGwKxdJ/bkoWgHBxgKHU4GOlSDIVlwkJztJpLbNFRrRMbv24qSbAbqhokjYAFcQRQz7FegXqvBnivdqMjeFX6v7lj/UOkVXrvgq6nZvXqOV9gWiy/IEom2DpD8xrGxoV4Ke7OAeHL2HxUgtacRAgqHtsu6juKunYTRe6ANwXqFdTt3L13SVj/SOk1VPp/uVaD8ovKtdio4O3hag4GFc/tVG8W39CrB+g+CvdHBy+V3UetEatZMUqpaJbmL+RoxvO88m8LJWosDPyQEudG3uXyt6z1K90cGqkD6z4KreLr+hXP6gtQcTKq4N3BWu3kuntWuRv8194Opa7VrE/UrvoI7FXrYVQdRHaq13eu9SWVzjLlCmwLWNM1Sm/wBd6qOo9yp1MKu+gntWsR9K12r7wdS13Hd5K6O32KUKj3J20XyBUM7h3r/NUjhXrNFmenyVZnr3bOHsDfyUnv3bVkejyVY4iOsUX+aqY3jvXyFR7k7KqtT7dA3oqqknYBCrQflF5UYn5cgnfpxW4dZQbjyhQv8Ak3rTf1YqMR8uYVKj8pvCoSNhEqob0V+FVNc3VmHIgN4zJKgNoFN0oOyPKFQEq6d6M6OmUhWbB3mhVp2ZHQqfEZo9VkU2nyQnWmy7gjyUvTbTTau5BN5oryOB6dyxPBXxwKwOIVkYd/xYe0ObPEQ2ZHQqaQjO03Ed+CrpAg2pJE7FI0ced23qRi6bvy37sl7z4zhWpuu2KgmPWK+7noRnRxPrsX2b/eyuM9vQUZM17z8XepsiVFymK58I7F4KIR3KL/8A0FaFW9m9VruRjVGscXHLktaTOAcwMfj0cWnOi+1faaMpE7FuuCbm4zwC4eKnFnYpj3XX700N1DU16oxVNN9Pmpe46TZqjx61AoB+A9YqFJwC2QjHzKwVf+A+xaDN5mo3TRc27S2Ivtx3xXioYAWAwcznFehAlpbOBvHIV/170CpVp111NqOk/h9OHsJmy7A5XeCs6dh0Tt0g7lbAIBumnxq0ODsVaDWuA+aza8x6qiKc842Whu0Xp06Qv0bM6y47b4CDTIkTdRTyWLQtRMJzw4afRl1rSMoSw4Hh++ae3RT9o4kgCvkOhB2lNqLmXtHn+BtWIdmKdiIDy5mAIFOKOkgOgy2ooAaUMI2DVwgNGA2TSdq0gswx15JFJ4zVawBZSoqW4b4uQLiXxwHrioa0NGyn4W0GNBzgTX/eP//aAAgBAQIBPyH/AMSQdhe1Wt4kESv0+v8AyzSOIhC6o0jiam1TCR4LXlmf3XRe5pB61EwOjcveSZohNRGC9fkW53qGTwoGICdyS8IrE6AEJa4bTv2pgwuxCYMtgy45fnPO+oDQhEI6o1A1o4x0Kb3bRQsWdBmMhtA5F6hCDhULByB1JKM4UuTucbt6mnEO+XKl7S1ESF38i2iCWLVBOFfdaprISO1X5pPjDg7nOmiLYCg18wPErV6nqSFeMzrpP4DQvK+Dx+Z+2F1HNfl6QenDc44cjGKnEokeSUyZgcOmKaQEjMxyrTpApC9JZFNDZunEp9NRUSNaMmbhui+MqAyfQZodAlVN8TQIwsnYdGYNElwYplAsPGTK2LHLUYF44IXiUsWlN/uEG8D4HH5mkTCFya8aG2y5Q5b0Lz21+yD8abnEcjTUlokIDUjPYnP0jZBLBxeFMJssnFpux/lRcFXimDM4F3+iRngVb0iDeh0i95OmBJxijwmwjJTGUXjFzUS5RRXECLAsHRO6isUldSGNU1Vgq6z2LNQzg68fqJz2M0ZbLnLnSIhKYNONB0lwuW59q2LoYegoTuOJUCHPaR8UDOjiJXkZKByckRXXR4IVHlztQHCNQxAtUWAF31TQ6U0uwXEdgdL7U9dhpFvagQt3zA/v0uRxJ6fumiDOx6Bn3rb4EckxK55sxy1lVYuTIblk8nmsmgYWjpIUfAG36igMHNUB11eANOcHEyPIy9qZc9pDxQVmg4VDYuhl6qhOu4nPcvpRtRu2PMjzSG2bXusQ9ypcTf8Amqch5MnuasZg5R1CkvUT3cqXDhWA7XjrX656H7FEUSwNRqlYUW5HmZ7fRlf9B4x9JT0OZURIlvt/aUlJ1a8v2itOMAp5wIP1X756H7NLkm0ge9460vQE93CrmUeU9CqMg5M+glC42/8AdSG2bXuky9inanZy5s+PpkY9rdD7VouHX6fTSct0J7zW04MPeFBrlvM7qpJJDgjzmi14E1I3cFMYbJ+IngKk0LPLVdk29bfU58600W6MzcXd/W1S4bJs/k8EVm8i6rz3JUoSR4A85pNct5ndVteDT2DRGC6E95r/ADV1XAr9Kys+9+p9vsyF5B5lCGRBzfcelQa9ef1W8etvymrbRLqKtzx2oTOHU2daFSQsG8qDY0lyGr+REcksT2ujNRNJjTAbHD6/I4VMX4a4TUeH+1DxIsMaLyxHZvGKkgYN4YO5rLmFKZy6tLrSq+0Q6Ar8s9q3j0v+EVJr14/dKWBJpd9g61kLwByPuypS9wb2jtZrQW3v9+ahFppeY1rBZpXJoTfvvTctBG6djQvmKiTp8DurJdvV9ZZjaDX6u3NSOLFuP9pOVJHAeEhuXouWgjdOzo3xNZLNa4GzF+21Ai01vEVoLb3+/NJ2B1rvisaB+ESBNEACmQSDhnTWiSBiTcOLQQgysTa2ru9qCg61s3471zqH38UfR3HCmDcNBo6zhcEF+eaJC6uhr7kYacVIRCQTYJM1JAYljHFE0JAj8khGErA+V7DhM1ObAS2w9IanLEMwcH6JF0Iu1BwAlNsWG+5S/Dlfy/qkclATdux2mo87AZEiYBPVTIBkBZRcki11tBrI0anWDGdNNdtaAiOyX1ya5K0xJZ3mv8/KNNSmZMgTUFzp1hkASJIEpE5OJvV0WXDTfLmtNV1sjPBmLxtmpy7RGQEtSxkjqxaZKboWCwYTuQtg7TagOYmpOI0guSJcNN6PJmgoF02tPSatdUhhckZVyCIxSkXkh4YgMOnissy3wtyOEFGzA5uwJuTCujwCgSykys2UNDTT8txOPK0UurgyuGd6gAzG3DnQEuELrtrnPBdaiW0tZPALU6gCCXh0N2Nat3qhdr3nHKiLEQWN28c9R0aS6tY3W37UMlSuTy4qA41xlGl23TPKhDJZGSNOVZkNzzrHVSdY/KFjeobp59aZzTEFHRKzBM3cwLFbCB2iX9Haa1mq9w7t61HD606gh6vZ9avrgQYtu8VMa4o2hp5BfnU7ozMP6xoVCtndBVQwABAFgDY/4MQxNnm15VEEnnu1g2IZOl40ols4SdJlqQVBLJnXzTm6O4n6aMJkZDmf8EBgSQB9EQWuXpTcia9A0yS0jiqGfSN7l0eCLGW+1I6Im11I1qxVWy6Z/wAq5fEPf3r4dVPkh4aTRy2u7Vc/eWJoEw3CU2qgDF/cgoV1lzQl9TjRGRlmSDmNnT81nYcEQ4cTg1oHxiERv7NCBgOdmxrnVQvnrRexJOhMKciL4TekrQrG5RMnLZx3llvERpGedXyyOltIpFsjkwx80zF6I2rIlFkxsG22wU2K1ctpzBx5qS4Urkh1Zs8gBx/4ZeFzK5RJuCb60pdFzC9bMzyrPCJrEdhr1rVs0yASsxgXKzbFluV9MEgUi9i75onGRSSNSZIRLMeWExTHtkqcLNyuBEADx/y5+DYW5eNaSaGwAOBH/wBf/9oADAMBAgICAwIAABDzzzzzn/zzzzyjzzzz9dgDPzzyhvS+Li9rdFDzApHhJ83CwQAhfYIy6pypyqCRk68jzzu07Kq+iu3yjzzzJJhnif3zyjzzyitN11f3zyjzzz2y/wDN7188o888usdSz9c88o888888dc8888o888888888888owwwwwwwwwwwwg//aAAgBAwIBPxD7QmrMxTDJYBHUR/EuoiSQBNggBVmCjt0VZExLEJAJHNHJahI3kiAUtZhVZ+TzlwS3FWzQCb4RaTkuToEXrOAAwOAfaE/QEAUKpgDhhGHFkeNayc/Kyi96waOvIkyTXg7BQXD896gozGYVhZIYYAwkSVdSwFy9xJjZdVStHshXEyRwOj9yampkEa3p094a1+qWNbAfNOUzDHPTzSig84JvxetOCx4vJJ4N3vS3N11br+EBgCc8axagYA5H4fWpisFyx8KgPQIzZx71i1PqChROMUXzU4lam/3g0HDs8uX6pWeeNApSRhiWa3utAExhqYrGP4bqKtHWiQgQGm33kASRrWYewPnSnYjkrUd1P69t5bjtJFAIl1/ATDCWCW4jaUuiURRDiCcLlnowjDe59TIAksAyrgjejupJxJQKNUIb0kWbR97pmyiEdxKtoJuX1BZVIHI20Bsrk5JTMtzWAzQ+LrqY6Cm0a2RMBAHGYq6faBAwMHs/HP8A4P8A/9oACAECAgE/EPuMgw/iSXXFJizXc3R57vshGL7RH0fqCR9AbJ9FgfUj7QH0EyApxN+WvirX8efCk6Kj8R+I1TVzRNjPHWiiXFjwfiJW4Aeq+WKgciuE9edTO7gVx1JRZqKxPveZGhM0DnQj8RSBKQNwWObQShmM/VagZtxcPXH4ACJI5PqYB9fsVaxE/wDNEP/aAAgBAQIBPxD/AMTVvxBaSKY7cXERLpX1BU/8iRBQXHHlXpTVrSTGpcYVkfJuBodmkV6fEzNOSeqg5AjnXdCbSzbK6lItjIesFLes0EURxbmOoWVxsqyOIHdNh6hr+ePtEXYxZbTpNQhwSmGbnobNO/Pj5x/kPhOpgZqkNtwm+FaO71y6TBr7lhRp4P0sAguExUS0zxMFyhqG4XgexF01aQdqEQnvlgycRniNQ0pm3BcJssIL+BB8+8Nnq+0ryxWogbWJlqhasmIgfg3+SGPlHGGF4eoGM/2W8CgFWgi3HpD1Yu/QxPIaq7Bq1DK1jf8AwdFAZ5PI7Jo1FJRGIUTtJzf6BDdayKdqgOCwbrKIcCEX9wfc42/k8N3Jihpyhdy/OJTslmfMmHyaVjG5bs/VvsfdMy7LsOtS/Op/7cfQIKrEqDsDK8qlA1BR9SS5C+6sSInf4TfPpvUSZEg1Qpe0Vdv8XhxvTpYrCnpm6klFzcSLDAgIbjWt/wCk1GPGoibtZci5x3KqScdhYGUDPBaR9VYzzHZ+7VfS7HiDB8mjblK7F+cCsSe35gcJ5K6VhwfLmhscHdKx7U3tPSv5rbBMqbeQhp7AL0ZMHiBW69B9QV4YEaj4JnBZLM6BguyhRv3seqhn2NQriInxDo1bSiiYVex+gvlFm9r2U4HViTwtyU5qexfOcBiXkEUM1BzvIW4ub+BQQyLN5tUcrdgqeyB2ZMniBW2C5U28lCm9561/FeGOda57V705PhxWJ/YM7hHNUnCDUDxPA2159uQmgGaXnE+edY9PhzSiWrd+fcOVaruGgMcdHQ1UvgUOqlxe7Svzu8e1WZ71cR58pXmiThiOySOiOj6QAyHU29qZl2AN7uNLLHN3e685nuVY3jlRwE6dFBqGnHPkdTVQ+BWqbhoAEsHV+fceVY9KEypOYT5513oCKAg4Sahcf4GNeSTZoR0ix6xMbujpS/hDiHmuHrH81lw+aEih33UH2OrmgorfhITG6hhMDvp7LQu/wZnl5k4VpYJI95S5/Ut8QdyfapTQBS6T1Pkpg67Bu5T1lpMd/g2XgWo/tITfZVygVLtsoOPV1lw+aUmn+Z/VfGg5B5pB0i5OtE7OrpQRY+qjdGDg2E65pBqwB8hzCr9uKXkP8HiHmnMY+5uB8aU3Vam6QgTJeiITgrxwAt2GBVgJuQeA4Dzl+vxOKhuMLITJ908NlCXuaQC4IDqSumA4K5bIdSerUGJN97cD40p/ADzGqD6xSY0YB8BzCpx2QcGQHXP3YWUw6nzZtXw1gXHQjlTN/qmJqJ+Iej8a0+KWYHeBndqG3n8v5uWv0jPeFXFWb4TouOy2DL9bXunsf2pR2fcHxFalhND39h2FQ39/l/MOFPiuv2MDO7TfiHm3+Wom/wA0zFUu396gTqnlUhfMwR8OH4YAB56OSplUnFmh2SrTUK+B4+1KqYh4b/wnCriK7lL9rJHCmlGxvJjvTSEEuOPpy8nu/wAqW6WSLGL1n0JD8k4dZotJtgO4dNHakjden2Bf061cmag4N5NQAjz1cvX8nXLpFjW6Dc1Vd0nGyirG1Qsly80EWKu1VABkYsF8Vigmb+cMGla6cqVCzjKXsS2moxBT7CBEDDy70bAkMrkcGuGJSiUBqdMITas8aCENkQiLNJublXf3QzkuLnoPyydWTT+8VtS4JrIbq4p4SDuYqWCdJei0Ow14VeIi7OYW8DXUjQGXAtgY4NSh8d0jpYNDjAJ4xx4EF10kJjgdA7PYzRmDkHYRpAkmBimsRNga06GgeAAwuj9kWtW4Z5XYIWGCiDYh0nEBRKY3iPy2smhJJYR4xtWGIKSbya1OZlGvJd89YyyHXSxLAELNqNgwHSDDgFX8AudGhKDmqxuemN20zZeayHkMfAFNDDOBFz247udZVmxqbr+xvVweUmAb48I7xbt4CK03FRT/ANEefsRd/IBAB0adPhpPQXzSTDhmukTqOzUHzEe/2mJ2rb1n829BR1/YXrGd9XEiLehjy9FWhHo5Lezu3vT6N8ShIYtvJwQi7YprQ55XhWSKrCfAAoz4BwBABYAwH/AGwSzNdBzUIJ3p9+8rXOVuxhKFjecxyp/BwvOuvKgLddJGPxpR2Jl6w60IxYIYYM9f+AA2mwKNFLgGGRXAKLzVnozOKQ6vOXIBb3AJAq+7r0uIavWgWBVPA2MyaEjr2BSBI4KIFte73s1NNlQA2DhjM86tAjOcqC1rGvCvEHpAKJCkWAXY/WgVlZQW2Ayd+WT80AibFudU2fXpQ3r5YJwP9qSVAH2yP9iK4mpEO/XVGlmsYBMPUJjcRahjbp0Xu5x8UBojTcbHOc0FSjVx52xe7YR9Oz4EIBabbtYeXiBXeySHblP5gGgj/g3sItUAEFcNLkHcoNlxWhi1a22rNk60N26spsiiHWw7Shkh4pAPVXQKJiigcdUbIwPBb1OIiko1BJfjeAS8/wDlPDqycBDgGRnehCII2RJEosGgAAAYIIsaf/X/AP/Z"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap');\nbody{font-family:'IBM Plex Sans Arabic',Cairo,sans-serif;background:#eef2f8;color:#16233c}\n.nav{background:#0a1330;box-shadow:none;border-bottom:1px solid #ffffff14}\n.nav .logo{color:#fff;font-size:1.1rem}\n.nav .logo small{color:#8fd8ff}\n.nav a{color:#bfe9ff;font-size:.82rem}\n.hero{background:linear-gradient(155deg,#0a1330 0%,#14265c 55%,#1b3a7a 100%);text-align:start;padding:28px 20px 32px;border-radius:0 0 30px 30px}\n.hero:before{content:\"\";position:absolute;inset:auto -50px -70px auto;width:230px;height:230px;background:radial-gradient(circle,#38e0d066,transparent 70%)}\n.hero .lg{width:90px;margin:0 0 12px;border-radius:20px;background:#fff;padding:8px;box-shadow:0 10px 26px #0007}\n.hero p{font-size:.94rem;max-width:33ch;color:#dbe6f5}\n.hero .btn{border-radius:12px}\n.chips{justify-content:flex-start;margin-top:14px}\n.chips span{border-color:#38e0d066;color:#d7f7ff;background:#ffffff0d}\nmain{max-width:560px}\nh2.s{border:0;padding:0;font-size:1.1rem;color:#14265c;display:flex;align-items:center;gap:8px}\nh2.s:before{content:\"\";width:26px;height:4px;border-radius:2px;background:#38e0d0}\n.pc{background:#fff;color:#16233c;border-radius:16px;border-inline-start:6px solid #38e0d0;box-shadow:0 6px 20px #0a133012;padding:16px}\n.pc h3{color:#14265c;font-size:1.2rem}\n.pc .tg{color:#3b5378;font-weight:700}\n.pc summary{background:#14265c;color:#fff}\n.pc ul{color:#33415c}\n.pc img{display:none}\n.contact{background:#14265c;border-radius:16px}\n.bar{background:#0a1330}\n.bar .a{background:#38e0d0;color:#06202e}\n.bar .c{background:#fff;color:#14265c}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لاكاديمية السلام للتدريب وتنمية المهارات ولا معتمد منه.\";font-size:.82rem}\n"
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
