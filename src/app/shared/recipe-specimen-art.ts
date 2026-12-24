import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {getRecipeSpecimenSpec} from '../data/recipe-artwork-utils';
import type {SignatureRecipe} from '../data/signature-recipes-data';

@Component({
  selector: 'app-recipe-specimen-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative w-full h-full overflow-hidden select-none"
      [style.background]="'linear-gradient(145deg, ' + spec().backdropFrom + ' 0%, ' + spec().backdropTo + ' 100%)'"
      role="img"
      [attr.aria-label]="recipe().name + ' botanical beverage formula illustration'"
    >
      <!-- Subtle archival editorial border & botanical corner ticks -->
      <div
        class="absolute inset-2.5 rounded-md border pointer-events-none"
        [style.border-color]="spec().accentInk + '22'"
      ></div>

      <!-- Top Archival Specimen Metadata -->
      <div class="absolute top-4 left-5 right-5 flex items-center justify-between gap-2 pointer-events-none">
        <span
          class="font-label text-[10px] tracking-[0.14em] uppercase opacity-75 tabular-nums"
          [style.color]="spec().accentInk"
        >
          PLATE {{ spec().code }}
        </span>
        <span
          class="font-label text-[10px] tracking-[0.12em] uppercase opacity-70"
          [style.color]="spec().accentInk"
        >
          {{ spec().serveNote }}
        </span>
      </div>

      <!-- Bespoke Layered Botanical Vessel / Pastry SVG -->
      <svg
        viewBox="0 0 320 240"
        class="w-full h-full block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient [id]="spec().gradientId" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" [attr.stop-color]="spec().topColor" />
            <stop offset="52%" [attr.stop-color]="spec().midColor" />
            <stop offset="100%" [attr.stop-color]="spec().bottomColor" />
          </linearGradient>
          <radialGradient [id]="spec().gradientId + '_halo'" cx="50%" cy="52%" r="44%">
            <stop offset="0%" [attr.stop-color]="spec().midColor" stop-opacity="0.22" />
            <stop offset="100%" [attr.stop-color]="spec().midColor" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Soft sunlit watercolor botanical halo & travertine shadow -->
        <circle cx="160" cy="126" r="82" [attr.fill]="'url(#' + spec().gradientId + '_halo)'" />
        <ellipse cx="160" cy="196" rx="56" ry="8" [attr.fill]="spec().accentInk" fill-opacity="0.09" />

        <!-- Subtle botanical background leaf silhouette -->
        <g [attr.stroke]="spec().accentInk" stroke-opacity="0.16" stroke-width="1.2" fill="none">
          <path d="M 74 176 C 64 134, 84 96, 114 78" />
          <path d="M 88 128 C 72 120, 66 106, 72 94 C 84 98, 92 110, 88 128 Z" />
          <path d="M 246 172 C 254 134, 236 100, 208 82" />
          <path d="M 232 130 C 248 122, 254 108, 248 96 C 236 100, 228 112, 232 130 Z" />
        </g>

        <!-- VESSEL SILHOUETTES -->
        @switch (spec().vessel) {
          @case ('coupe') {
            <g>
              <!-- Stem & base -->
              <line x1="160" y1="138" x2="160" y2="188" [attr.stroke]="spec().accentInk" stroke-width="2.2" stroke-opacity="0.72" />
              <ellipse cx="160" cy="190" rx="28" ry="5" fill="#FFFFFF" fill-opacity="0.65" [attr.stroke]="spec().accentInk" stroke-width="1.6" stroke-opacity="0.7" />
              <!-- Liquid fill -->
              <path d="M 109 86 Q 112 134 160 137 Q 208 134 211 86 Z" [attr.fill]="'url(#' + spec().gradientId + ')'" fill-opacity="0.92" />
              <!-- Rim & glass reflection -->
              <ellipse cx="160" cy="86" rx="51" ry="8" [attr.fill]="spec().topColor" fill-opacity="0.75" [attr.stroke]="spec().accentInk" stroke-width="1.6" stroke-opacity="0.65" />
              <path d="M 106 82 Q 110 137 160 140 Q 210 137 214 82" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <path d="M 122 96 Q 126 122 142 130" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.55" />
            </g>
          }

          @case ('highball') {
            <g>
              <rect x="126" y="68" width="68" height="122" rx="8" fill="#FFFFFF" fill-opacity="0.35" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <rect x="130" y="84" width="60" height="101" rx="5" [attr.fill]="'url(#' + spec().gradientId + ')'" fill-opacity="0.92" />
              <line x1="138" y1="88" x2="138" y2="178" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-opacity="0.45" />
              <line x1="176" y1="54" x2="165" y2="176" [attr.stroke]="spec().accentInk" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.65" />
            </g>
          }

          @case ('rocks') {
            <g>
              <path d="M 116 92 L 122 184 Q 123 190 130 190 L 190 190 Q 197 190 198 184 L 204 92 Z" fill="#FFFFFF" fill-opacity="0.35" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <path d="M 120 106 L 125 182 Q 126 186 131 186 L 189 186 Q 194 186 195 182 L 200 106 Z" [attr.fill]="'url(#' + spec().gradientId + ')'" fill-opacity="0.92" />
              <!-- Crystal facets -->
              <path d="M 126 154 L 143 184 L 160 154 L 177 184 L 194 154" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.45" />
              <line x1="131" y1="112" x2="134" y2="174" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-opacity="0.45" />
            </g>
          }

          @case ('boba-cup') {
            <g>
              <!-- Wide brass boba straw -->
              <path d="M 176 48 L 164 176" stroke="#B68B4C" stroke-width="6.5" stroke-linecap="round" />
              <path d="M 176 48 L 164 176" stroke="#F0D4A2" stroke-width="2" stroke-linecap="round" stroke-opacity="0.7" />
              <!-- Cup body -->
              <path d="M 118 82 L 127 182 Q 129 190 138 190 L 182 190 Q 191 190 193 182 L 202 82 Z" fill="#FFFFFF" fill-opacity="0.38" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <path d="M 122 95 L 130 180 Q 132 186 139 186 L 181 186 Q 188 186 190 180 L 198 95 Z" [attr.fill]="'url(#' + spec().gradientId + ')'" fill-opacity="0.94" />
              <ellipse cx="160" cy="82" rx="42" ry="6" fill="#FFFFFF" fill-opacity="0.6" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-opacity="0.65" />
              <line x1="132" y1="104" x2="137" y2="168" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-opacity="0.45" />
            </g>
          }

          @case ('ceramic-mug') {
            <g>
              <!-- Saucer -->
              <ellipse cx="160" cy="188" rx="64" ry="9" fill="#FAF6EE" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-opacity="0.6" />
              <!-- Handle -->
              <path d="M 205 112 C 230 112, 230 156, 200 156" fill="none" [attr.stroke]="spec().accentInk" stroke-width="7" stroke-linecap="round" stroke-opacity="0.22" />
              <path d="M 205 112 C 228 112, 228 154, 200 154" fill="none" stroke="#FAF6EE" stroke-width="4.2" stroke-linecap="round" />
              <path d="M 205 112 C 230 112, 230 156, 200 156" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.6" stroke-opacity="0.68" />
              <!-- Ceramic vessel -->
              <path d="M 112 96 L 118 164 Q 124 185 160 185 Q 196 185 202 164 L 208 96 Z" fill="#FAF6EE" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <!-- Liquid surface & rosetta -->
              <ellipse cx="160" cy="96" rx="48" ry="11" [attr.fill]="'url(#' + spec().gradientId + ')'" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-opacity="0.68" />
              <path d="M 142 96 Q 160 88 178 96 Q 160 104 142 96 Z" fill="#FFFFFF" fill-opacity="0.58" />
              <!-- Steam wisps -->
              <path d="M 146 76 Q 140 64 148 52" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.38" />
              <path d="M 164 73 Q 158 60 166 47" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.38" />
              <path d="M 180 77 Q 175 65 182 55" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.32" />
            </g>
          }

          @case ('matcha-bowl') {
            <g>
              <path d="M 102 104 Q 106 184 160 186 Q 214 184 218 104 Z" fill="#F6F1E6" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <ellipse cx="160" cy="104" rx="58" ry="13" [attr.fill]="'url(#' + spec().gradientId + ')'" [attr.stroke]="spec().accentInk" stroke-width="1.6" stroke-opacity="0.68" />
              <ellipse cx="160" cy="104" rx="42" ry="7" fill="#FFFFFF" fill-opacity="0.22" />
              <!-- Chasen whisk silhouette resting beside -->
              <path d="M 220 178 L 236 122" stroke="#B68B4C" stroke-width="5" stroke-linecap="round" />
              <path d="M 229 124 L 244 126 M 231 118 L 243 120" stroke="#B68B4C" stroke-width="1.6" stroke-linecap="round" />
            </g>
          }

          @case ('iced-latte') {
            <g>
              <path d="M 122 72 L 128 184 Q 129 190 136 190 L 184 190 Q 191 190 192 184 L 198 72 Z" fill="#FFFFFF" fill-opacity="0.36" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <path d="M 126 88 L 131 182 Q 132 186 138 186 L 182 186 Q 188 186 189 182 L 194 88 Z" [attr.fill]="'url(#' + spec().gradientId + ')'" fill-opacity="0.93" />
              <!-- Espresso-oat ribbon swirl -->
              <path d="M 128 122 Q 146 112 162 126 T 192 120" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-opacity="0.46" />
              <path d="M 130 144 Q 152 134 172 148 T 191 142" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-opacity="0.34" />
              <line x1="136" y1="94" x2="139" y2="174" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-opacity="0.45" />
            </g>
          }

          @case ('fluted-smoothie') {
            <g>
              <path d="M 176 48 L 166 174" stroke="#B68B4C" stroke-width="4.5" stroke-linecap="round" />
              <path d="M 124 72 L 128 184 Q 129 190 136 190 L 184 190 Q 191 190 192 184 L 196 72 Z" fill="#FFFFFF" fill-opacity="0.36" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <path d="M 127 82 L 131 182 Q 132 186 138 186 L 182 186 Q 188 186 189 182 L 193 82 Z" [attr.fill]="'url(#' + spec().gradientId + ')'" fill-opacity="0.95" />
              <!-- Fluted glass ridges -->
              <line x1="142" y1="84" x2="144" y2="184" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.35" />
              <line x1="154" y1="84" x2="155" y2="184" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.28" />
              <line x1="166" y1="84" x2="165" y2="184" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.28" />
              <line x1="178" y1="84" x2="176" y2="184" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.35" />
            </g>
          }

          @case ('pastry-croissant') {
            <g>
              <ellipse cx="160" cy="170" rx="82" ry="22" fill="#FAF6EE" [attr.stroke]="spec().accentInk" stroke-width="1.6" stroke-opacity="0.65" />
              <ellipse cx="160" cy="170" rx="64" ry="15" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1" stroke-opacity="0.24" />
              <!-- Laminated crescent pastry -->
              <path d="M 96 158 C 104 114, 134 98, 160 98 C 186 98, 216 114, 224 158 C 206 168, 184 168, 160 166 C 136 168, 114 168, 96 158 Z" [attr.fill]="'url(#' + spec().gradientId + ')'" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <!-- Flaky laminate seams -->
              <path d="M 122 114 Q 130 140 120 162" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-opacity="0.45" />
              <path d="M 146 101 Q 152 134 144 165" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-opacity="0.45" />
              <path d="M 174 101 Q 168 134 176 165" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-opacity="0.45" />
              <path d="M 198 114 Q 190 140 200 162" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1.5" stroke-opacity="0.45" />
            </g>
          }

          @case ('pastry-plate') {
            <g>
              <ellipse cx="160" cy="172" rx="82" ry="22" fill="#FAF6EE" [attr.stroke]="spec().accentInk" stroke-width="1.6" stroke-opacity="0.65" />
              <ellipse cx="160" cy="172" rx="64" ry="14" fill="none" [attr.stroke]="spec().accentInk" stroke-width="1" stroke-opacity="0.22" />
              <!-- Artisanal bakery dome / loaf / bun -->
              <path d="M 108 164 C 108 116, 130 100, 160 100 C 190 100, 212 116, 212 164 Q 160 176 108 164 Z" [attr.fill]="'url(#' + spec().gradientId + ')'" [attr.stroke]="spec().accentInk" stroke-width="1.8" stroke-opacity="0.72" />
              <path d="M 118 128 Q 160 112 202 128" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-opacity="0.52" />
            </g>
          }
        }

        <!-- SIGNATURE TEXTURE OVERLAYS -->
        @switch (spec().texture) {
          @case ('tapioca-pearls') {
            <g fill="#2A1D18" fill-opacity="0.88">
              <circle cx="139" cy="176" r="5" />
              <circle cx="151" cy="179" r="5" />
              <circle cx="163" cy="177" r="5" />
              <circle cx="175" cy="179" r="5" />
              <circle cx="184" cy="174" r="4.5" />
              <circle cx="145" cy="168" r="4.5" />
              <circle cx="158" cy="168" r="4.5" />
              <circle cx="171" cy="168" r="4.5" />
              <circle cx="138" cy="174" r="1.4" fill="#FFFFFF" fill-opacity="0.55" />
              <circle cx="162" cy="175" r="1.4" fill="#FFFFFF" fill-opacity="0.55" />
            </g>
          }
          @case ('popping-boba') {
            <g [attr.fill]="spec().topColor" fill-opacity="0.88" [attr.stroke]="spec().accentInk" stroke-width="0.9" stroke-opacity="0.55">
              <circle cx="140" cy="176" r="5" />
              <circle cx="152" cy="178" r="5" />
              <circle cx="165" cy="177" r="5" />
              <circle cx="177" cy="178" r="5" />
              <circle cx="147" cy="167" r="4.5" />
              <circle cx="160" cy="167" r="4.5" />
              <circle cx="173" cy="168" r="4.5" />
            </g>
          }
          @case ('bubbles') {
            <g fill="#FFFFFF" fill-opacity="0.55">
              <circle cx="144" cy="160" r="2.2" />
              <circle cx="156" cy="144" r="2.8" />
              <circle cx="170" cy="154" r="2" />
              <circle cx="150" cy="126" r="2.5" />
              <circle cx="166" cy="120" r="1.8" />
              <circle cx="174" cy="136" r="2.6" />
              <circle cx="158" cy="108" r="2" />
            </g>
          }
          @case ('ice-cubes') {
            <g fill="#FFFFFF" fill-opacity="0.34" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.65">
              <rect x="137" y="108" width="18" height="18" rx="3" transform="rotate(-12 146 117)" />
              <rect x="160" y="114" width="18" height="18" rx="3" transform="rotate(14 169 123)" />
              <rect x="148" y="136" width="17" height="17" rx="3" transform="rotate(7 156 144)" />
            </g>
          }
          @case ('glaze-drizzle') {
            <path d="M 118 134 Q 134 118 148 134 T 178 130 T 204 138" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.72" />
          }
          @case ('crumb-flecks') {
            <g [attr.fill]="spec().accentInk" fill-opacity="0.55">
              <circle cx="138" cy="126" r="2.6" />
              <circle cx="155" cy="118" r="3" />
              <circle cx="174" cy="126" r="2.6" />
              <circle cx="163" cy="138" r="2.2" />
              <circle cx="144" cy="142" r="2.2" />
            </g>
          }
          @default {}
        }

        <!-- BOTANICAL GARNISH ACCENT -->
        @switch (spec().garnish) {
          @case ('citrus-wheel') {
            <g transform="translate(194 84)">
              <circle cx="0" cy="0" r="16" fill="#F8D264" [attr.stroke]="spec().accentInk" stroke-width="1.4" stroke-opacity="0.65" />
              <circle cx="0" cy="0" r="12" fill="#FFF4C2" fill-opacity="0.72" />
              <line x1="-11" y1="0" x2="11" y2="0" stroke="#E0A526" stroke-width="1.1" />
              <line x1="0" y1="-11" x2="0" y2="11" stroke="#E0A526" stroke-width="1.1" />
              <line x1="-8" y1="-8" x2="8" y2="8" stroke="#E0A526" stroke-width="1.1" />
            </g>
          }
          @case ('chili-lime') {
            <g transform="translate(192 84)">
              <circle cx="0" cy="0" r="15" fill="#9BC356" [attr.stroke]="spec().accentInk" stroke-width="1.3" stroke-opacity="0.65" />
              <circle cx="0" cy="0" r="11" fill="#E9F5CE" fill-opacity="0.78" />
              <circle cx="-14" cy="8" r="6" fill="#C93B2B" stroke="#FFFFFF" stroke-width="1.2" />
              <circle cx="-14" cy="8" r="2.2" fill="#F9D5A7" />
            </g>
          }
          @case ('mint-sprig') {
            <g transform="translate(184 74)">
              <path d="M 0 18 Q 6 6 18 -6" fill="none" stroke="#2D5A37" stroke-width="1.8" stroke-linecap="round" />
              <path d="M 4 8 C -8 2, -6 -10, 6 -8 C 12 -4, 10 4, 4 8 Z" fill="#5D9A62" stroke="#2D5A37" stroke-width="1.2" />
              <path d="M 12 4 C 14 -8, 26 -8, 24 4 C 20 10, 14 8, 12 4 Z" fill="#73B375" stroke="#2D5A37" stroke-width="1.2" />
            </g>
          }
          @case ('rose-petals') {
            <g>
              <ellipse cx="148" cy="84" rx="9" ry="5" fill="#D96B84" fill-opacity="0.85" transform="rotate(-18 148 84)" />
              <ellipse cx="164" cy="80" rx="8" ry="4.5" fill="#EA95A8" fill-opacity="0.9" transform="rotate(14 164 80)" />
              <ellipse cx="176" cy="85" rx="7" ry="4" fill="#C85370" fill-opacity="0.82" transform="rotate(-8 176 85)" />
            </g>
          }
          @case ('lavender-sprig') {
            <g transform="translate(182 68)">
              <line x1="0" y1="24" x2="14" y2="-10" stroke="#5E7352" stroke-width="1.6" stroke-linecap="round" />
              <circle cx="9" cy="2" r="3" fill="#8C71B8" />
              <circle cx="13" cy="-4" r="3" fill="#A68CD0" />
              <circle cx="7" cy="-6" r="2.8" fill="#7A5FA8" />
              <circle cx="15" cy="-10" r="2.6" fill="#9D83C7" />
            </g>
          }
          @case ('berry-trio') {
            <g transform="translate(184 82)">
              <circle cx="-6" cy="4" r="6" fill="#533273" stroke="#FFFFFF" stroke-width="1" />
              <circle cx="4" cy="0" r="6.5" fill="#9E2A48" stroke="#FFFFFF" stroke-width="1" />
              <circle cx="12" cy="7" r="5.5" fill="#3C2359" stroke="#FFFFFF" stroke-width="1" />
            </g>
          }
          @case ('cucumber-ribbon') {
            <path d="M 142 162 Q 168 136 148 106 Q 134 86 156 72" fill="none" stroke="#548B57" stroke-width="8" stroke-linecap="round" stroke-opacity="0.58" />
          }
          @case ('rosemary-sprig') {
            <g transform="translate(182 68)">
              <line x1="0" y1="28" x2="14" y2="-10" stroke="#365A3D" stroke-width="1.8" stroke-linecap="round" />
              <line x1="4" y1="14" x2="-4" y2="8" stroke="#365A3D" stroke-width="1.4" stroke-linecap="round" />
              <line x1="7" y1="8" x2="16" y2="5" stroke="#365A3D" stroke-width="1.4" stroke-linecap="round" />
              <line x1="9" y1="1" x2="1" y2="-5" stroke="#365A3D" stroke-width="1.4" stroke-linecap="round" />
              <line x1="12" y1="-5" x2="21" y2="-8" stroke="#365A3D" stroke-width="1.4" stroke-linecap="round" />
            </g>
          }
          @case ('cinnamon-anise') {
            <g transform="translate(198 180)">
              <rect x="-18" y="-3" width="34" height="6" rx="3" fill="#8C4F28" transform="rotate(-12)" />
              <circle cx="20" cy="4" r="6" fill="#6E3A1C" />
              <circle cx="20" cy="4" r="2.2" fill="#D5A678" />
            </g>
          }
          @default {
            <g transform="translate(190 182)">
              <ellipse cx="0" cy="0" rx="8" ry="4" fill="#6D8E58" transform="rotate(-18)" />
              <ellipse cx="12" cy="4" rx="7" ry="3.5" fill="#84A66E" transform="rotate(20)" />
            </g>
          }
        }
      </svg>

      <!-- Bottom Botanical Flavor Key -->
      <div class="absolute bottom-3.5 left-5 right-5 flex items-center justify-between gap-2 pointer-events-none">
        <span
          class="font-label text-[10px] tracking-[0.1em] uppercase opacity-80 truncate"
          [style.color]="spec().accentInk"
        >
          {{ spec().botanicalTag }}
        </span>
        <span
          class="font-label text-[10px] tracking-[0.08em] uppercase opacity-65 shrink-0"
          [style.color]="spec().accentInk"
        >
          House Formula
        </span>
      </div>
    </div>
  `,
})
export class RecipeSpecimenArt {
  readonly recipe = input.required<SignatureRecipe>();

  readonly spec = computed(() => getRecipeSpecimenSpec(this.recipe()));
}
