# Design System

## Color Palette

### Light Mode
```
Primary:    #18181b  ███  zinc-900
Secondary:  #71717a  ███  zinc-500
Background: #ffffff  ███  white
Surface:    #fafafa  ███  zinc-50
Text:       #09090b  ███  zinc-950
Muted:      #71717a  ███  zinc-500
Border:     #e4e4e7  ███  zinc-200
```

### Dark Mode
```
Primary:    #fafafa  ███  zinc-50
Secondary:  #a1a1aa  ███  zinc-400
Background: #09090b  ███  zinc-950
Surface:    #18181b  ███  zinc-900
Text:       #fafafa  ███  zinc-50
Muted:      #a1a1aa  ███  zinc-400
Border:     #27272a  ███  zinc-800
```

## Typography

### Font Sizes
```
xs:   12px  - Captions, metadata
sm:   14px  - Body text, labels
md:   16px  - Primary content
lg:   18px  - Subheadings
xl:   24px  - Section titles
xxl:  32px  - Hero titles
```

### Font Weights
```
Regular:   400  - Body text
Medium:    500  - Labels, emphasis
Semibold:  600  - Headings, buttons
Bold:      700  - Hero titles
```

## Spacing Scale
```
xs:   4px   ▪
sm:   8px   ▪▪
md:  16px   ▪▪▪▪
lg:  24px   ▪▪▪▪▪▪
xl:  32px   ▪▪▪▪▪▪▪▪
```

## Border Radius
```
sm:   6px   ╭─╮  Small elements
md:   8px   ╭──╮ Buttons, inputs
lg:  12px   ╭───╮ Cards, containers
```

## Shadows

### Light Mode
```
shadowColor: #000
shadowOffset: { width: 0, height: 1 }
shadowOpacity: 0.05
shadowRadius: 2-3
elevation: 1-2
```

### Dark Mode
```
Same subtle approach
Maintains depth without heaviness
```

## Component Specs

### Button
```
Heights:
  Small:  36px
  Medium: 40px
  Large:  48px

Padding:
  Small:  8px vertical, 12px horizontal
  Medium: 10px vertical, 16px horizontal
  Large:  12px vertical, 24px horizontal

Border Radius: 8px
Font Weight: 500 (medium)
Active Opacity: 0.7
```

### Card
```
Padding: 24px
Border Radius: 12px
Border: 1px solid border color
Shadow: Subtle (opacity 0.05)
Elevation: 2
```

### Tab Bar
```
Height: 60px
Padding: 8px top/bottom
Icon Size: 22px
Label Size: 12px
Border: 1px top
```

## Usage Examples

### Hero Section
```typescript
<Text style={{
  fontSize: 36,
  fontWeight: '700',
  color: theme.colors.text,
  marginBottom: 4,
  letterSpacing: -0.5,
}}>
  Welcome
</Text>
```

### Section Title
```typescript
<Text style={{
  fontSize: 18,
  fontWeight: '600',
  color: theme.colors.text,
  marginBottom: 8,
}}>
  Section Title
</Text>
```

### Body Text
```typescript
<Text style={{
  fontSize: 14,
  color: theme.colors.textSecondary,
  lineHeight: 20,
}}>
  Body content goes here
</Text>
```

### Card with Border
```typescript
<View style={{
  backgroundColor: theme.colors.surface,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: theme.colors.border,
  padding: 24,
}}>
  {/* Content */}
</View>
```

## Design Principles

1. **Minimalism** - Remove unnecessary elements
2. **Consistency** - Use the system throughout
3. **Hierarchy** - Clear visual importance
4. **Spacing** - Generous, harmonious
5. **Contrast** - Readable, accessible
6. **Subtlety** - Refined, not flashy
7. **Clarity** - Purpose-driven design

## Accessibility

- Minimum touch target: 40px
- Minimum text size: 14px
- Contrast ratio: WCAG AA
- Clear focus states
- Semantic structure

## Best Practices

✅ **Do:**
- Use the spacing scale
- Maintain consistent borders
- Apply subtle shadows
- Use semantic colors
- Follow typography hierarchy

❌ **Don't:**
- Mix spacing values
- Use heavy shadows
- Overcomplicate layouts
- Ignore contrast ratios
- Skip visual feedback
