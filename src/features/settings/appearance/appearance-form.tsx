import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { fonts } from '@/config/fonts'
import { cn } from '@/lib/utils'
import { useStyle, type Style } from '@/context/style-provider'
import { useBaseColor, type BaseColor } from '@/context/base-color-provider'
import { useTheme } from '@/context/theme-provider'
import { useRadius, type Radius } from '@/context/radius-provider'
import { useMenu, type MenuColor, type MenuAccent } from '@/context/menu-provider'
import {
  useAccentColor,
  type AccentColor,
} from '@/context/accent-color-provider'
import { useFont } from '@/context/font-provider'
import { useLayoutDensity, type LayoutDensity } from '@/context/layout-density-provider'
import { useShadowIntensity, type ShadowIntensity } from '@/context/shadow-intensity-provider'
import { useFontScale, type FontScale } from '@/context/font-scale-provider'
import { ChevronDownIcon } from '@radix-ui/react-icons'
import { buttonVariants } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const styles: { value: Style; label: string; description: string }[] = [
  { value: 'vega', label: 'Vega', description: 'Clean, neutral, familiar' },
  { value: 'nova', label: 'Nova', description: 'Compact, reduced spacing' },
  { value: 'maia', label: 'Maia', description: 'Soft, rounded, generous' },
  { value: 'lyra', label: 'Lyra', description: 'Boxy, sharp edges' },
  { value: 'mira', label: 'Mira', description: 'Very compact, dense' },
  { value: 'aurora', label: 'Aurora', description: 'Vibrant gradients, glass design' },
]

const baseColors: { value: BaseColor; label: string }[] = [
  { value: 'neutral', label: 'Neutral' },
  { value: 'stone', label: 'Stone' },
  { value: 'zinc', label: 'Zinc' },
  { value: 'gray', label: 'Gray' },
  { value: 'slate', label: 'Slate' },
  { value: 'sand', label: 'Sand' },
  { value: 'rose', label: 'Rose' },
]

const radiusOptions: { value: Radius; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'none', label: 'None' },
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
]

const menuColorOptions: { value: MenuColor; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'follow-base-color', label: 'Follow Base Color' },
]

const menuAccentOptions: { value: MenuAccent; label: string }[] = [
  { value: 'subtle', label: 'Subtle' },
  { value: 'strong', label: 'Strong' },
]

const accentColors: { value: AccentColor; label: string; colorClass: string }[] =
  [
    { value: 'gray', label: 'Gray', colorClass: 'bg-gray-500' },
    { value: 'amber', label: 'Amber', colorClass: 'bg-amber-500' },
    { value: 'blue', label: 'Blue', colorClass: 'bg-blue-500' },
    { value: 'cyan', label: 'Cyan', colorClass: 'bg-cyan-500' },
    { value: 'emerald', label: 'Emerald', colorClass: 'bg-emerald-500' },
    { value: 'fuchsia', label: 'Fuchsia', colorClass: 'bg-fuchsia-500' },
    { value: 'green', label: 'Green', colorClass: 'bg-green-500' },
    { value: 'indigo', label: 'Indigo', colorClass: 'bg-indigo-500' },
    { value: 'lime', label: 'Lime', colorClass: 'bg-lime-500' },
    { value: 'orange', label: 'Orange', colorClass: 'bg-orange-500' },
    { value: 'pink', label: 'Pink', colorClass: 'bg-pink-500' },
    { value: 'purple', label: 'Purple', colorClass: 'bg-purple-500' },
    { value: 'red', label: 'Red', colorClass: 'bg-red-500' },
    { value: 'rose', label: 'Rose', colorClass: 'bg-rose-500' },
    { value: 'sky', label: 'Sky', colorClass: 'bg-sky-500' },
    { value: 'teal', label: 'Teal', colorClass: 'bg-teal-500' },
    { value: 'yellow', label: 'Yellow', colorClass: 'bg-yellow-500' },
  ]

export function AppearanceForm() {
  const { style, setStyle } = useStyle()
  const { baseColor, setBaseColor } = useBaseColor()
  const { theme, setTheme } = useTheme()
  const { radius, setRadius } = useRadius()
  const { menuColor, setMenuColor, menuAccent, setMenuAccent } = useMenu()
  const { accentColor, setAccentColor } = useAccentColor()
  const { font, setFont } = useFont()
  const { layoutDensity, setLayoutDensity } = useLayoutDensity()
  const { shadowIntensity, setShadowIntensity } = useShadowIntensity()
  const { fontScale, setFontScale } = useFontScale()

  return (
    <div className='flex flex-col gap-6'>
      <Tabs defaultValue='general' className='w-full'>
        <TabsList className='grid w-full grid-cols-3 mb-4 h-14'>
          <TabsTrigger value='general'>General</TabsTrigger>
          <TabsTrigger value='layout'>Layout</TabsTrigger>
          <TabsTrigger value='typography'>Typography</TabsTrigger>
        </TabsList>

        {/* General Tab */}
        <TabsContent value='general' className='space-y-8 pt-2'>
          {/* Style Section */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Style</Label>
              <p className='text-sm text-muted-foreground'>
                Choose the layout style and overall aesthetic
              </p>
            </div>
            <RadioGroup value={style} onValueChange={(val) => setStyle(val as Style)}>
              <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
                {styles.map((s) => (
                  <Label
                    key={s.value}
                    className={cn(
                      'flex items-center gap-3 rounded-lg border-2 p-3 cursor-pointer transition-all hover:bg-accent/50',
                      style === s.value ? 'border-primary bg-accent/80' : 'border-muted'
                    )}
                  >
                    <RadioGroupItem value={s.value} />
                    <div className='flex-1'>
                      <div className='font-medium'>{s.label}</div>
                      <div className='text-xs text-muted-foreground line-clamp-1'>
                        {s.description}
                      </div>
                    </div>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </section>

          <Separator />

          {/* Base Color Section */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Base Color</Label>
              <p className='text-sm text-muted-foreground'>
                Select the base color palette for your theme
              </p>
            </div>
            <RadioGroup
              value={baseColor}
              onValueChange={(val) => setBaseColor(val as BaseColor)}
            >
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7'>
                {baseColors.map((bc) => (
                  <Label
                    key={bc.value}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-lg border-2 p-2 px-3 cursor-pointer transition-all hover:bg-accent/50 text-sm h-10',
                      baseColor === bc.value ? 'border-primary bg-accent/80' : 'border-muted'
                    )}
                  >
                    <RadioGroupItem value={bc.value} className='sr-only' />
                    <span className='font-medium capitalize'>{bc.label}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </section>

          <Separator />

          {/* Accent Color Section */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Accent Color</Label>
              <p className='text-sm text-muted-foreground'>
                Select the primary color for actions and highlights
              </p>
            </div>
            <RadioGroup
              value={accentColor}
              onValueChange={(val) => setAccentColor(val as AccentColor)}
            >
              <div className='grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-9'>
                {accentColors.map((ac) => (
                  <Label
                    key={ac.value}
                    className={cn(
                      'flex flex-col items-center gap-1.5 rounded-lg border-2 p-2 cursor-pointer transition-all hover:bg-accent/50',
                      accentColor === ac.value ? 'border-primary bg-accent/80' : 'border-muted'
                    )}
                  >
                    <RadioGroupItem value={ac.value} className='sr-only' />
                    <div className={cn('h-8 w-8 rounded-full shadow-sm', ac.colorClass)} />
                    <span className='text-[10px] sm:text-xs font-medium'>{ac.label}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </section>

          <Separator />

          {/* Theme Section */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Theme</Label>
              <p className='text-sm text-muted-foreground'>
                Switch between light and dark mode
              </p>
            </div>
            <RadioGroup
              value={theme === 'system' ? 'light' : theme}
              onValueChange={(val) => setTheme(val as 'light' | 'dark')}
              className='grid max-w-lg grid-cols-2 gap-4'
            >
              <Label className='[&:has([data-state=checked])>div]:border-primary transition-all cursor-pointer'>
                <RadioGroupItem value='light' className='sr-only' />
                <div className='rounded-md border-2 border-muted p-1 hover:border-accent hover:bg-accent/20'>
                  <div className='space-y-2 rounded-sm bg-[#ecedef] p-2'>
                    <div className='space-y-2 rounded-md bg-white p-2 shadow-sm'>
                      <div className='h-2 w-[80px] rounded-lg bg-[#ecedef]' />
                      <div className='h-2 w-[100px] rounded-lg bg-[#ecedef]' />
                    </div>
                    <div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm'>
                      <div className='h-4 w-4 rounded-full bg-[#ecedef]' />
                      <div className='h-2 w-[100px] rounded-lg bg-[#ecedef]' />
                    </div>
                  </div>
                </div>
                <span className='block w-full p-2 text-center text-sm font-medium'>
                  Light
                </span>
              </Label>
              <Label className='[&:has([data-state=checked])>div]:border-primary transition-all cursor-pointer'>
                <RadioGroupItem value='dark' className='sr-only' />
                <div className='rounded-md border-2 border-muted p-1 hover:border-accent hover:bg-accent/20'>
                  <div className='space-y-2 rounded-sm bg-slate-950 p-2'>
                    <div className='space-y-2 rounded-md bg-slate-800 p-2 shadow-sm'>
                      <div className='h-2 w-[80px] rounded-lg bg-slate-400' />
                      <div className='h-2 w-[100px] rounded-lg bg-slate-400' />
                    </div>
                    <div className='flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm'>
                      <div className='h-4 w-4 rounded-full bg-slate-400' />
                      <div className='h-2 w-[100px] rounded-lg bg-slate-400' />
                    </div>
                  </div>
                </div>
                <span className='block w-full p-2 text-center text-sm font-medium'>
                  Dark
                </span>
              </Label>
            </RadioGroup>
          </section>
        </TabsContent>

        {/* Layout Tab */}
        <TabsContent value='layout' className='space-y-8 pt-2'>
          {/* Layout Density */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Layout Density</Label>
              <p className='text-sm text-muted-foreground'>
                Control spacing and information density
              </p>
            </div>
            <RadioGroup
              value={layoutDensity}
              onValueChange={(val) => setLayoutDensity(val as LayoutDensity)}
            >
              <div className='grid grid-cols-1 gap-2 sm:grid-cols-3'>
                {(['comfortable', 'compact', 'spacious'] as LayoutDensity[]).map((density) => (
                  <Label
                    key={density}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-lg border-2 p-3 cursor-pointer transition-all hover:bg-accent/50 text-sm h-9',
                      layoutDensity === density ? 'border-primary bg-accent/80' : 'border-muted'
                    )}
                  >
                    <RadioGroupItem value={density} className='sr-only' />
                    <span className='font-medium capitalize'>{density}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </section>

          <Separator />

          {/* Shadow Intensity */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Shadow Intensity</Label>
              <p className='text-sm text-muted-foreground'>
                Adjust the depth and prominence of UI elements
              </p>
            </div>
            <RadioGroup
              value={shadowIntensity}
              onValueChange={(val) => setShadowIntensity(val as ShadowIntensity)}
            >
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-4'>
                {(['none', 'subtle', 'medium', 'strong'] as ShadowIntensity[]).map((intensity) => (
                  <Label
                    key={intensity}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-lg border-2 p-3 cursor-pointer transition-all hover:bg-accent/50 text-sm h-9',
                      shadowIntensity === intensity ? 'border-primary bg-accent/80' : 'border-muted'
                    )}
                  >
                    <RadioGroupItem value={intensity} className='sr-only' />
                    <span className='font-medium capitalize'>{intensity}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </section>

          <Separator />

          {/* Radius Section */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Radius</Label>
              <p className='text-sm text-muted-foreground'>
                Set the roundness of components and containers
              </p>
            </div>
            <RadioGroup
              value={radius}
              onValueChange={(val) => setRadius(val as Radius)}
            >
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-5'>
                {radiusOptions.map((r) => (
                  <Label
                    key={r.value}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-lg border-2 p-3 cursor-pointer transition-all hover:bg-accent/50 text-sm h-9',
                      radius === r.value ? 'border-primary bg-accent/80' : 'border-muted'
                    )}
                  >
                    <RadioGroupItem value={r.value} />
                    <span className='font-normal'>{r.label}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </section>

          <Separator />

          {/* Menu Appearance Group */}
          <div className='grid gap-6 sm:grid-cols-2'>
            {/* Menu Color Section */}
            <section className='space-y-3'>
              <div>
                <Label className='text-base font-semibold'>Menu Color</Label>
                <p className='text-sm text-muted-foreground'>
                  Sidebar color scheme
                </p>
              </div>
              <RadioGroup
                value={menuColor}
                onValueChange={(val) => setMenuColor(val as MenuColor)}
              >
                <div className='grid gap-2'>
                  {menuColorOptions.map((mc) => (
                    <Label
                      key={mc.value}
                      className={cn(
                        'flex items-center gap-3 rounded-lg border-2 p-3 cursor-pointer transition-all hover:bg-accent/50',
                        menuColor === mc.value ? 'border-primary bg-accent/80' : 'border-muted'
                      )}
                    >
                      <RadioGroupItem value={mc.value} />
                      <span className='font-medium text-sm'>{mc.label}</span>
                    </Label>
                  ))}
                </div>
              </RadioGroup>
            </section>

            {/* Menu Accent Section */}
            <section className='space-y-3'>
              <div>
                <Label className='text-base font-semibold'>Menu Accent</Label>
                <p className='text-sm text-muted-foreground'>
                  Sidebar highlight intensity
                </p>
              </div>
              <RadioGroup
                value={menuAccent}
                onValueChange={(val) => setMenuAccent(val as MenuAccent)}
              >
                <div className='grid gap-2'>
                  {menuAccentOptions.map((ma) => (
                    <Label
                      key={ma.value}
                      className={cn(
                        'flex items-center gap-3 rounded-lg border-2 p-3 cursor-pointer transition-all hover:bg-accent/50',
                        menuAccent === ma.value ? 'border-primary bg-accent/80' : 'border-muted'
                      )}
                    >
                      <RadioGroupItem value={ma.value} />
                      <span className='font-medium text-sm'>{ma.label}</span>
                    </Label>
                  ))}
                </div>
              </RadioGroup>
            </section>
          </div>
        </TabsContent>

        {/* Typography Tab */}
        <TabsContent value='typography' className='space-y-8 pt-2'>
          {/* Font Section */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Font Family</Label>
              <p className='text-sm text-muted-foreground'>
                Choose the typeface used across the application
              </p>
            </div>
            <div className='relative w-max'>
              <select
                className={cn(
                  buttonVariants({ variant: 'outline' }),
                  'w-[240px] appearance-none font-normal capitalize px-4',
                  'dark:bg-background dark:hover:bg-background h-14'
                )}
                value={font}
                onChange={(e) => setFont(e.target.value as typeof font)}
              >
                {fonts.map((f) => (
                  <option key={f} value={f}>
                    {f.replace('-', ' ')}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className='absolute end-3 top-3.5 h-4 w-4 opacity-50' />
            </div>
          </section>

          <Separator />

          {/* Font Scale */}
          <section className='space-y-3'>
            <div>
              <Label className='text-base font-semibold'>Font Scale</Label>
              <p className='text-sm text-muted-foreground'>
                Scale the base font size for better readability
              </p>
            </div>
            <RadioGroup
              value={fontScale}
              onValueChange={(val) => setFontScale(val as FontScale)}
            >
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-4'>
                {(['small', 'normal', 'large', 'extra-large'] as FontScale[]).map((scale) => (
                  <Label
                    key={scale}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-lg border-2 p-3 cursor-pointer transition-all hover:bg-accent/50 text-sm h-9',
                      fontScale === scale ? 'border-primary bg-accent/80' : 'border-muted'
                    )}
                  >
                    <RadioGroupItem value={scale} className='sr-only' />
                    <span className='font-medium capitalize'>{scale.replace('-', ' ')}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </section>
        </TabsContent>
      </Tabs>
    </div>
  )
}
