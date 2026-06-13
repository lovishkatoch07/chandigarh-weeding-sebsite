export interface GalleryItem {
  id: string;
  category: 'BRIDAL' | 'CEREMONIES' | 'VENUES' | 'CANDID' | 'EDITORIAL';
  title: string;
  image: string;
  aspectRatio?: string;
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  hasPlayIcon?: boolean;
}

export const HERO_SLIDES = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3dZBWwUtImq1EyURVnFAaDouVg2MtIxQIMR8wQaRwhurT-r1_8-aEGP6zvFvNs0qcAjOrpW58vX7ikGTgdmSnN8oZXZLmC_1v4vHfB7nWsfJNMi1El5NuqKk7kx1Q0fuLMQlTWEguTJWSLbEH2cy5aKHVjzt06cUTbkgQChM3oTDN0B129lQYLPcyFbN8XFzpp1Hyeuq7GN5WpcATozHkSQIuEe7RxJH7T569B0bR_o6rh01HQgwAgZ_yCOtMsSEqxHWxBZgOop4",
    alt: "Capturing Love Stories - Editorial Traditional Couple"
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCM6tqT539o1NeqfeDGdwYBk8GNR64OViv0wgKZni8Gw-U8yy7nluwRmScjp1dgTPCverX8ciYRJ1p1I0uaxB4TnAYj4gAVMurAmrBGxcKyRnrU-ElvHEBswmN1t9Qe0kQsN_JpHe8UipXxtSM-vrzi6UNYYrLPneE_-ZD9jX3y_XWUuAtVVIj1zf2WG5cb7ZMSmrr0ALY-7F4Ni7Fx8sVrlS2QXfJ5ZMVCdzqKg9adZdtGIj9o7gQPvL_kUkYngeimUsAFjsXBS_s",
    alt: "Capturing Love Stories - Elegant Couple Sunset"
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdy04YZNCEPLObZ8GjPOLF2WhrparUWpyVLKMr93KCyAYz0HRwSFzH6xvuRFA-sOyZ_DeRXHS_KmO2eFdhdNJ0fiRnMYaMpH2Q7MHkD0Vviqm1Fb_U5n-jd3wva-mpCSKvR1N1S44vhayYDLxrnfL_icw2r9ns_mo-FbjUtlaQdxGctz6UTryc1qItJUlnI7cDRWGYdToG4tXmW2j-_Ov7XkQzaU9Pq5ywmNfntOoRjXq1ZAJxXAZHCbXbTOKK38wm-BdBd2dDtQY",
    alt: "Capturing Love Stories - Intimate Moments"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    category: "BRIDAL",
    title: "Editorial Bridal Portrait",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLv_TAIo_GMSqCsYYODnpks9hQsCnintVYb8K-ec9qPZGNvCcCaJZ-J55v5yncfycw6nEIfjw2MJTFuub9CwZxZIr55H9Y0liPed9LuomvG-VsyHwec-npRgSHMLMPuRu4otyjQOy29GxJrAdp-ANIFZc7DZMzvjJdyx7tsk_FRV7drz0DwNrgTmbj1KJWUv19s79-2AeD2OFZSN7LsFuDwCKecAGjN-QxTM-vJ9exI5PjvQHVjacdox5G8",
  },
  {
    id: "g2",
    category: "CEREMONIES",
    title: "Haldi Ceremonial Details",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvbJmUTP-CihrN259e7qVZ5-mLPp8_uuFmaEQKKyRjLS3FLbAX73ETpzhGs063lZ9--ESOAbtZC7sbrA8V-zA2zzdqmiBApVjpd1tqPymvWGswBxrtfcpnt9IMR7uvE0r4ikhLMIjyeIvU2JKtRup3I3E6GTW5AauB_7umJQSQU-UvbM3llNWwRnmEok5XVXhFZsezTd32Y5IjS-87yZN5ngzm25jRD5YgZHkGdkKgiVPQJWC9ld_uqCws",
  },
  {
    id: "g3",
    category: "VENUES",
    title: "Grand Heritage Venue",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvWi-RY4rjnOZyZRhfApXwErThMdoAGVUcNneGXs9ySCpgquOupnAjTP01ltiRHL9E-uALHYj93GkNVyg_2kNtVhXmH_q2RvwHnKKRQy0JgdUoBjtzCMYZOSruR2c6I7pS-awJAp49JMtJHDfJnv4luTGbdTFEzHhJynkynGHeAn933iWAfmOwxnPNvK8VDUqMq_6D8X8Z1TGCyLRc5Idq0ART5p2BPtWJwZXRiJCyD-_gs_1ul0j8GFg",
  },
  {
    id: "g4",
    category: "CANDID",
    title: "Joyful Baraat Procession",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLur_PCpS9tuJtnhAvB7ytqxDJLyqh6t_xEUstUt6WFSbFj8OPZucgKxDjGMmozfiQEcgDdmeTgXfF4KgeKsHjQ4qA6d3LcFaH8ij0RG_pWdYhmUZdb81J-EfY-lgG87GLq_HpBgEk33fLMS2HVBbkFjMY-ufcEhO6aOz4s1gvPuqTgIFk6cCSNmZFGKAcb-XHdZJRQm1EB0Xzeq6dNfGKMOb_6_sHbSf6lA6d-lu-RogPLFJcQwQcJP1ZM",
  },
  {
    id: "g5",
    category: "EDITORIAL",
    title: "Bridal Red traditional attire portrait",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf2yri7PIPgbd2FwogwHvH0my1ZJe9T9rMPXjbLyFdbskKElOj49wGWePCn7iI4Oa5NVKsnEHh13NeDCaba3_anQQ-jv3rcdfk_D5x2xUm0iYeiA_JMDkVM1bpL6-kmeoShGOggwm5jKRx_ElBBPiLr16uaMjatQZ5v2m9gfiXxKfXU5nR15dGNM-8Tnhost7wDwsviTi-6_Jm_BUDtc6sC1xSM9RUbyEkeUvY8P4IxsT2ob4kIX779B8fiT9k9vjhjakZ5_xqO5o",
  },
  {
    id: "g6",
    category: "CANDID",
    title: "Moments of Joy - Haldi",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBc-oNfUeoRL9eDU9RaB-Kdd397kePGqdU-pJb_6DJ79dAmjpA6m0XzZ8mxK8x6R14m1xb6IDm4tHVExcZifVjRTTRGIU4UJJCRD4BYL35xlHSyMJLDH9HbCpyDi8yGemrnVUu7x51aRb74IVfJxHUjuZ4KUvYb9DSkhJ6-q27DifUk5HZ0bOfepyuqm4fRbdgY7EV8yFuqjNDiWQR0S9IdxWHW-VPUGsUYuJmTN_NHtKk9WZxtl905I8uBNTqbcMijNVuxJNlX9DQ",
  },
  {
    id: "g7",
    category: "BRIDAL",
    title: "Fine Art Bridal Details",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXZY1erUszGYCq88JdqclGyTYgj58mR9TaHh8u3bVZclw3wESd_f90cckt8BPcICTcWC853ZQeiSUXXCq27UvdIu8kDXCuqFWMIbnZ1fXGgi_UKvXnuZfFsmhwaYhz8h1MFVNyg-JOnI2_ilJWiqiMHr2FQMIxSw6wB2oc8_9Jgn_qY-AZcfF_RTtvyjB-wvyvdpncIEnvLCeI9NroXZk4TPh6jVlVUp9VYtkxxibDDbB-a3n5IhOcuhdsKaMSjJzIdmkuBkNxhhE",
  },
  {
    id: "g8",
    category: "CEREMONIES",
    title: "Varmala Garland Exchange",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdzqVIQGLTymsULf3uGtifJlmy2svP5zGMepsDs9GWnuXEYeVKicnU9btX7W3-AmJxyfalJwLIlm_G-cgXS2yktX3vb25nJ3QQFD0CN2X8hSNRi3Fe7OIELG5MDBgxDa6aJ0-4Al9hwGt2FyRhQLuLwPhrb8ypRbhN3Ujx4soRf4kf8qWAch7fmbrONBfFqpguCzXI4JI4n3-FtB2SP3KABfmXSA07yezRMQGwtfjjd7ld7szPnA1p1Kx9lNkL_Ev2pNus2ZqI73k",
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "s1",
    num: "01",
    title: "Wedding Photography",
    description: "Our core expertise lies in capturing the grandeur and intimate nuances of your celebration. We employ an editorial approach, blending unscripted candids with styled, magazine-worthy portraits to create a timeless visual heirloom.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCsezjFsCg_u-P-meXCum0uzRLWYBMDksFSnsjD1ffmCLitEdE7LtywQt4_p8P8TWN0r77b7euVddJKIqdAYPEFcoZAZSLNTMFyQULDL7n0_sTZdi2m09VBZ-u-3d4DUcKOhFF1WXiqHClL9khoSXK3RAjd_5ip0I-r0OV_sqc6czW_c4BnaScRyWhCpn7ajxxl0hCzC-_Sa7gbAYrVIZcsPD_dDpndokBl3PpKto9cdE8B8O_6IRaFYA-HidyzlVAiKGafXREIFo",
    ctaText: "Explore Galleries"
  },
  {
    id: "s2",
    num: "02",
    title: "Pre-Wedding Storytelling",
    description: "Before the chaos of the grand celebration, we craft serene narratives that focus entirely on your connection. These conceptual shoots are styled meticulously to reflect your unique journey in breathtaking locations.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkQqJRqrU-AWffZJYuGMwqVX8PC7u6YevJGyjftFqXQYFSgvADvqk2salWnWEWTLhgIGVOaGkoOXTpdKFmXeslPZsnYM-d7e7Kw-BnlhczRl8ZBE8cBrUNwGoWfvnvmphgmCHodgv5_cVCbXtsEf5mvppIJihIL8Nvtmw16sbS9YGst5uM_sIB-tXPwBtZ2L38t9R9U5wZ2p0yeJArWSRta7HMU81BQdpOBf0e5Wj2awSp1Qw8DFF418EYXXDjbetg3FY9UFdIQPU",
    ctaText: "View Concepts"
  },
  {
    id: "s3",
    num: "03",
    title: "Cinematic Films",
    description: "We produce emotionally resonant wedding films that rival cinematic features. Using high-end grading, tailored soundscapes, and non-linear narrative structures, we ensure every laugh and tear is immortalized beautifully.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmAWy4m28zFFjP428t_dpHMR2QAEL6CbfqeYgbRLLPVktp6TZFRP0UNVR1KPDFI_9Y2MxB8D79R5Z9wMOydjnLm0jizo5I3qBbMYjZaBXzgEZnse5N_ScFg1UnV4SPHn_-Y01WkJr6qZMfOH4tNfv1uEGodwmQDvAMaoRQMNxANKlvEqiKa4UzhmRZ9ayzNrkkybkR6J67pOH4PwhWN049mcH7gha7dtzZO3582EN49YK5uDLjkFMbzvA0hBshnn4EADyqd4zMHxA",
    ctaText: "Watch Films",
    hasPlayIcon: true
  },
  {
    id: "s4",
    num: "04",
    title: "Comprehensive Coverage",
    description: "From the vibrant energy of the Sangeet to the quiet moments of preparation, our comprehensive coverage ensures no detail is missed. We operate discreetly, preserving the atmosphere of every distinct event.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEYWqhQdeXOmlaT4Z8fYBVV6SoxeqJh66zzMdaxWoPM8QZEFX-zGznh1FYRHjR5vt3DX0FLKAsyCMkb-BTgvgTAQK9hODod1yyAW31ZH4xsDCOfstmZv54RU3kalW_4dvsEBtQXUCnkv20FCUoKdAofGK9_iSfCcq77dNhuPsP9PUJStnq6GYl0-19I1bj6U8WkiO3dU6Mfuc_i0wLAEKnxW_VMn17V2znnusggMeyHqcXAtv9sdLneRYOd1MJy1ag7qrnB1jBrtw",
    ctaText: "Learn More"
  }
];

export const STUDIO_DETAILS = {
  addressLines: [
    "SCO 1016-17, Sector 22",
    "Chandigarh, 160022",
    "India"
  ],
  email: "hello@chandigarhphotographers.com",
  phone: "+91 98765 43210",
  whatsappNumber: "+919876543210",
  mapImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO1_6YCbgLq-UcdnWshMtHLROabCNUroWQ6aNZfdCi2FrVvpjdXcB2zj6jNTqD04DQ5Ds-oY6TnDoudAyCH7BzYD_REB86lBMUfQoxOrueiYWLNVRS1mjP_YZ1EbyQdk71TdC1EvkPE2S__rLOrfvPy50LOQ0my1pnzUt1xu8VLtOSdvMd8K5J8wCNUo4p1g12WClxhsUfmv3a8RMO4yW2sF_8zfRn3q_MT5ogsuE1MOAjiyXmYWC4YXFKD5XU51z2ildRbI41iEk",
  mapAlt: "Minimalist map of Sector 22, Chandigarh, India showing studio location",
  contactBgImage: "https://lh3.googleusercontent.com/aida/AP1WRLvBfhYUFrSEw_LICae3HP_CgJKkWsgJEo8L4RfzEWL5SYZauTCHPvCB6rXXk-L0L1uMrpNU_cqI5x72PoaoZdGeXeQHAF1rthpgNq-2KjeaARJ_4C6envJKerEcn-TpYzRm8dGLHZjrh07OxDk35b8LuEmjTCPevf0HfPqwc_bhfaw00Vt7__z1SEsV9-WSxGpj6ZF-9V39hnwh9HjAN9kjD6fLeLuuehj5nhAgMssYVBtbfpfN_ixRtg"
};
