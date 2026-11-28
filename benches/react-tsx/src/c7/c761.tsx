import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2284 } from '../c22/c2284';
import { Component2285 } from '../c22/c2285';
import { Component2286 } from '../c22/c2286';

interface Item761<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode761 { Compact, Expanded, Hidden }

export interface Component761Props extends BaseProps {
  label?: string;
  initialMode?: Mode761;
  children?: ReactNode;
}

function computeItems761(seed: number, size: number): Item761[] {
  const items: Item761[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 307) % 997 });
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

export function Component761({ id, depth, className, onSelect, label = 'Component 761', initialMode = Mode761.Compact }: Component761Props) {
  const [mode, setMode] = useState<Mode761>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems761(307, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode761.Compact ? Mode761.Expanded : Mode761.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode761.Hidden) return null;

  return (
    <section className={classNames('component-761', className, mode === Mode761.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode761.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2284 id={id + '-2284'} depth={depth + 1} onSelect={onSelect} />
        <Component2285 id={id + '-2285'} depth={depth + 1} onSelect={onSelect} />
        <Component2286 id={id + '-2286'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
