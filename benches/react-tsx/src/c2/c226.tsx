import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component679 } from '../c6/c679';
import { Component680 } from '../c6/c680';
import { Component681 } from '../c6/c681';

interface Item226<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode226 { Compact, Expanded, Hidden }

export interface Component226Props extends BaseProps {
  label?: string;
  initialMode?: Mode226;
  children?: ReactNode;
}

function computeItems226(seed: number, size: number): Item226[] {
  const items: Item226[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 644) % 997 });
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

export function Component226({ id, depth, className, onSelect, label = 'Component 226', initialMode = Mode226.Compact }: Component226Props) {
  const [mode, setMode] = useState<Mode226>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems226(644, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode226.Compact ? Mode226.Expanded : Mode226.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode226.Hidden) return null;

  return (
    <section className={classNames('component-226', className, mode === Mode226.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode226.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component679 id={id + '-679'} depth={depth + 1} onSelect={onSelect} />
        <Component680 id={id + '-680'} depth={depth + 1} onSelect={onSelect} />
        <Component681 id={id + '-681'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
