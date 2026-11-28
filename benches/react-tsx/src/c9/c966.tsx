import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2899 } from '../c28/c2899';
import { Component2900 } from '../c29/c2900';
import { Component2901 } from '../c29/c2901';

interface Item966<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode966 { Compact, Expanded, Hidden }

export interface Component966Props extends BaseProps {
  label?: string;
  initialMode?: Mode966;
  children?: ReactNode;
}

function computeItems966(seed: number, size: number): Item966[] {
  const items: Item966[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 350) % 997 });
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

export function Component966({ id, depth, className, onSelect, label = 'Component 966', initialMode = Mode966.Compact }: Component966Props) {
  const [mode, setMode] = useState<Mode966>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems966(350, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode966.Compact ? Mode966.Expanded : Mode966.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode966.Hidden) return null;

  return (
    <section className={classNames('component-966', className, mode === Mode966.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode966.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2899 id={id + '-2899'} depth={depth + 1} onSelect={onSelect} />
        <Component2900 id={id + '-2900'} depth={depth + 1} onSelect={onSelect} />
        <Component2901 id={id + '-2901'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
