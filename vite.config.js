import { defineConfig } from "vite"
import { VitePWA } from "vite-plugin-pwa"

export default defineConfig({
    plugins: [
        VitePWA({
            registerType: "autoUpdate",
            devOptions: {
                enabled: true
            },
            manifest: {
                name: "BirdWatch",
                short_name: "BirdWatch",
                background_color: "#1D8055",
                description: "En fågelskådningsapp som visar fågelställen och fågelobservationer",
                display: "standalone",
                icons: [
                    {
                        src: "icon-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "any maskable"
                    },
                    {
                        src: "icon-192x192.png",
                        sizes: "192x192",
                        type: "image/png"
                    },
                    {
                        src: "apple-touch-icon.png",
                        sizes: "180x180",
                        type: "image/png"

                    },
                                        {
                        src: "icon-64x64.png",
                        sizes: "64x64",
                        type: "image/png"

                    }
                ]
            }
        })
    ]
})