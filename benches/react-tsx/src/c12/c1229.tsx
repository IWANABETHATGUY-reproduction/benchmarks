import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3688 } from '../c36/c3688';
import { Component3689 } from '../c36/c3689';
import { Component3690 } from '../c36/c3690';

interface Item1229<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1229 { Compact, Expanded, Hidden }

export interface Component1229Props extends BaseProps {
  label?: string;
  initialMode?: Mode1229;
  children?: ReactNode;
}

function computeItems1229(seed: number, size: number): Item1229[] {
  const items: Item1229[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 892) % 997 });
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

export function Component1229({ id, depth, className, onSelect, label = 'Component 1229', initialMode = Mode1229.Compact }: Component1229Props) {
  const [mode, setMode] = useState<Mode1229>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1229(892, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1229.Compact ? Mode1229.Expanded : Mode1229.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1229.Hidden) return null;

  return (
    <section className={classNames('component-1229', className, mode === Mode1229.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1229.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3688 id={id + '-3688'} depth={depth + 1} onSelect={onSelect} />
        <Component3689 id={id + '-3689'} depth={depth + 1} onSelect={onSelect} />
        <Component3690 id={id + '-3690'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
