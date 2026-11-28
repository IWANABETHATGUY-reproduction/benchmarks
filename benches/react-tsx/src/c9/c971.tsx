import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2914 } from '../c29/c2914';
import { Component2915 } from '../c29/c2915';
import { Component2916 } from '../c29/c2916';

interface Item971<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode971 { Compact, Expanded, Hidden }

export interface Component971Props extends BaseProps {
  label?: string;
  initialMode?: Mode971;
  children?: ReactNode;
}

function computeItems971(seed: number, size: number): Item971[] {
  const items: Item971[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 513) % 997 });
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

export function Component971({ id, depth, className, onSelect, label = 'Component 971', initialMode = Mode971.Compact }: Component971Props) {
  const [mode, setMode] = useState<Mode971>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems971(513, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode971.Compact ? Mode971.Expanded : Mode971.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode971.Hidden) return null;

  return (
    <section className={classNames('component-971', className, mode === Mode971.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode971.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2914 id={id + '-2914'} depth={depth + 1} onSelect={onSelect} />
        <Component2915 id={id + '-2915'} depth={depth + 1} onSelect={onSelect} />
        <Component2916 id={id + '-2916'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
