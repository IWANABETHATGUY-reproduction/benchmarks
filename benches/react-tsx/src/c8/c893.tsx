import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2680 } from '../c26/c2680';
import { Component2681 } from '../c26/c2681';
import { Component2682 } from '../c26/c2682';

interface Item893<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode893 { Compact, Expanded, Hidden }

export interface Component893Props extends BaseProps {
  label?: string;
  initialMode?: Mode893;
  children?: ReactNode;
}

function computeItems893(seed: number, size: number): Item893[] {
  const items: Item893[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 26) % 997 });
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

export function Component893({ id, depth, className, onSelect, label = 'Component 893', initialMode = Mode893.Compact }: Component893Props) {
  const [mode, setMode] = useState<Mode893>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems893(26, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode893.Compact ? Mode893.Expanded : Mode893.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode893.Hidden) return null;

  return (
    <section className={classNames('component-893', className, mode === Mode893.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode893.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2680 id={id + '-2680'} depth={depth + 1} onSelect={onSelect} />
        <Component2681 id={id + '-2681'} depth={depth + 1} onSelect={onSelect} />
        <Component2682 id={id + '-2682'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
