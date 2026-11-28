import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2761 } from '../c27/c2761';
import { Component2762 } from '../c27/c2762';
import { Component2763 } from '../c27/c2763';

interface Item920<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode920 { Compact, Expanded, Hidden }

export interface Component920Props extends BaseProps {
  label?: string;
  initialMode?: Mode920;
  children?: ReactNode;
}

function computeItems920(seed: number, size: number): Item920[] {
  const items: Item920[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 120) % 997 });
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

export function Component920({ id, depth, className, onSelect, label = 'Component 920', initialMode = Mode920.Compact }: Component920Props) {
  const [mode, setMode] = useState<Mode920>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems920(120, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode920.Compact ? Mode920.Expanded : Mode920.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode920.Hidden) return null;

  return (
    <section className={classNames('component-920', className, mode === Mode920.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode920.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2761 id={id + '-2761'} depth={depth + 1} onSelect={onSelect} />
        <Component2762 id={id + '-2762'} depth={depth + 1} onSelect={onSelect} />
        <Component2763 id={id + '-2763'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
