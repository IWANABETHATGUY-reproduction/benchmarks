import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2134 } from '../c21/c2134';
import { Component2135 } from '../c21/c2135';
import { Component2136 } from '../c21/c2136';

interface Item711<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode711 { Compact, Expanded, Hidden }

export interface Component711Props extends BaseProps {
  label?: string;
  initialMode?: Mode711;
  children?: ReactNode;
}

function computeItems711(seed: number, size: number): Item711[] {
  const items: Item711[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 87) % 997 });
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

export function Component711({ id, depth, className, onSelect, label = 'Component 711', initialMode = Mode711.Compact }: Component711Props) {
  const [mode, setMode] = useState<Mode711>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems711(87, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode711.Compact ? Mode711.Expanded : Mode711.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode711.Hidden) return null;

  return (
    <section className={classNames('component-711', className, mode === Mode711.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode711.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2134 id={id + '-2134'} depth={depth + 1} onSelect={onSelect} />
        <Component2135 id={id + '-2135'} depth={depth + 1} onSelect={onSelect} />
        <Component2136 id={id + '-2136'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
