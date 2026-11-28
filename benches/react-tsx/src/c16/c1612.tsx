import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4837 } from '../c48/c4837';
import { Component4838 } from '../c48/c4838';
import { Component4839 } from '../c48/c4839';

interface Item1612<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1612 { Compact, Expanded, Hidden }

export interface Component1612Props extends BaseProps {
  label?: string;
  initialMode?: Mode1612;
  children?: ReactNode;
}

function computeItems1612(seed: number, size: number): Item1612[] {
  const items: Item1612[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 190) % 997 });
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

export function Component1612({ id, depth, className, onSelect, label = 'Component 1612', initialMode = Mode1612.Compact }: Component1612Props) {
  const [mode, setMode] = useState<Mode1612>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1612(190, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1612.Compact ? Mode1612.Expanded : Mode1612.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1612.Hidden) return null;

  return (
    <section className={classNames('component-1612', className, mode === Mode1612.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1612.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4837 id={id + '-4837'} depth={depth + 1} onSelect={onSelect} />
        <Component4838 id={id + '-4838'} depth={depth + 1} onSelect={onSelect} />
        <Component4839 id={id + '-4839'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
