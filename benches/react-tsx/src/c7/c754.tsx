import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2263 } from '../c22/c2263';
import { Component2264 } from '../c22/c2264';
import { Component2265 } from '../c22/c2265';

interface Item754<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode754 { Compact, Expanded, Hidden }

export interface Component754Props extends BaseProps {
  label?: string;
  initialMode?: Mode754;
  children?: ReactNode;
}

function computeItems754(seed: number, size: number): Item754[] {
  const items: Item754[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 263) % 997 });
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

export function Component754({ id, depth, className, onSelect, label = 'Component 754', initialMode = Mode754.Compact }: Component754Props) {
  const [mode, setMode] = useState<Mode754>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems754(263, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode754.Compact ? Mode754.Expanded : Mode754.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode754.Hidden) return null;

  return (
    <section className={classNames('component-754', className, mode === Mode754.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode754.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2263 id={id + '-2263'} depth={depth + 1} onSelect={onSelect} />
        <Component2264 id={id + '-2264'} depth={depth + 1} onSelect={onSelect} />
        <Component2265 id={id + '-2265'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
