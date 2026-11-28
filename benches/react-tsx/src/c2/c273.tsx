import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component820 } from '../c8/c820';
import { Component821 } from '../c8/c821';
import { Component822 } from '../c8/c822';

interface Item273<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode273 { Compact, Expanded, Hidden }

export interface Component273Props extends BaseProps {
  label?: string;
  initialMode?: Mode273;
  children?: ReactNode;
}

function computeItems273(seed: number, size: number): Item273[] {
  const items: Item273[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 591) % 997 });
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

export function Component273({ id, depth, className, onSelect, label = 'Component 273', initialMode = Mode273.Compact }: Component273Props) {
  const [mode, setMode] = useState<Mode273>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems273(591, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode273.Compact ? Mode273.Expanded : Mode273.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode273.Hidden) return null;

  return (
    <section className={classNames('component-273', className, mode === Mode273.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode273.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component820 id={id + '-820'} depth={depth + 1} onSelect={onSelect} />
        <Component821 id={id + '-821'} depth={depth + 1} onSelect={onSelect} />
        <Component822 id={id + '-822'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
