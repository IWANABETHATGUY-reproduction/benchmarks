import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2659 } from '../c26/c2659';
import { Component2660 } from '../c26/c2660';
import { Component2661 } from '../c26/c2661';

interface Item886<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode886 { Compact, Expanded, Hidden }

export interface Component886Props extends BaseProps {
  label?: string;
  initialMode?: Mode886;
  children?: ReactNode;
}

function computeItems886(seed: number, size: number): Item886[] {
  const items: Item886[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 446) % 997 });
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

export function Component886({ id, depth, className, onSelect, label = 'Component 886', initialMode = Mode886.Compact }: Component886Props) {
  const [mode, setMode] = useState<Mode886>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems886(446, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode886.Compact ? Mode886.Expanded : Mode886.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode886.Hidden) return null;

  return (
    <section className={classNames('component-886', className, mode === Mode886.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode886.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2659 id={id + '-2659'} depth={depth + 1} onSelect={onSelect} />
        <Component2660 id={id + '-2660'} depth={depth + 1} onSelect={onSelect} />
        <Component2661 id={id + '-2661'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
