import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2992 } from '../c29/c2992';
import { Component2993 } from '../c29/c2993';
import { Component2994 } from '../c29/c2994';

interface Item997<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode997 { Compact, Expanded, Hidden }

export interface Component997Props extends BaseProps {
  label?: string;
  initialMode?: Mode997;
  children?: ReactNode;
}

function computeItems997(seed: number, size: number): Item997[] {
  const items: Item997[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 246) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component997({ id, depth, className, onSelect, label = 'Component 997', initialMode = Mode997.Compact }: Component997Props) {
  const [mode, setMode] = useState<Mode997>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems997(246, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode997.Compact ? Mode997.Expanded : Mode997.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode997.Hidden) return null;

  return (
    <section className={classNames('component-997', className, mode === Mode997.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode997.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2992 id={id + '-2992'} depth={depth + 1} onSelect={onSelect} />
        <Component2993 id={id + '-2993'} depth={depth + 1} onSelect={onSelect} />
        <Component2994 id={id + '-2994'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
