import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4879 } from '../c48/c4879';
import { Component4880 } from '../c48/c4880';
import { Component4881 } from '../c48/c4881';

interface Item1626<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1626 { Compact, Expanded, Hidden }

export interface Component1626Props extends BaseProps {
  label?: string;
  initialMode?: Mode1626;
  children?: ReactNode;
}

function computeItems1626(seed: number, size: number): Item1626[] {
  const items: Item1626[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 827) % 997 });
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

export function Component1626({ id, depth, className, onSelect, label = 'Component 1626', initialMode = Mode1626.Compact }: Component1626Props) {
  const [mode, setMode] = useState<Mode1626>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1626(827, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1626.Compact ? Mode1626.Expanded : Mode1626.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1626.Hidden) return null;

  return (
    <section className={classNames('component-1626', className, mode === Mode1626.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1626.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4879 id={id + '-4879'} depth={depth + 1} onSelect={onSelect} />
        <Component4880 id={id + '-4880'} depth={depth + 1} onSelect={onSelect} />
        <Component4881 id={id + '-4881'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
