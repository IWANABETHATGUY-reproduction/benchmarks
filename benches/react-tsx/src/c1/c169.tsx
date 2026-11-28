import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component508 } from '../c5/c508';
import { Component509 } from '../c5/c509';
import { Component510 } from '../c5/c510';

interface Item169<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode169 { Compact, Expanded, Hidden }

export interface Component169Props extends BaseProps {
  label?: string;
  initialMode?: Mode169;
  children?: ReactNode;
}

function computeItems169(seed: number, size: number): Item169[] {
  const items: Item169[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 358) % 997 });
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

export function Component169({ id, depth, className, onSelect, label = 'Component 169', initialMode = Mode169.Compact }: Component169Props) {
  const [mode, setMode] = useState<Mode169>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems169(358, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode169.Compact ? Mode169.Expanded : Mode169.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode169.Hidden) return null;

  return (
    <section className={classNames('component-169', className, mode === Mode169.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode169.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component508 id={id + '-508'} depth={depth + 1} onSelect={onSelect} />
        <Component509 id={id + '-509'} depth={depth + 1} onSelect={onSelect} />
        <Component510 id={id + '-510'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
