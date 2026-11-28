import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3130 } from '../c31/c3130';
import { Component3131 } from '../c31/c3131';
import { Component3132 } from '../c31/c3132';

interface Item1043<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1043 { Compact, Expanded, Hidden }

export interface Component1043Props extends BaseProps {
  label?: string;
  initialMode?: Mode1043;
  children?: ReactNode;
}

function computeItems1043(seed: number, size: number): Item1043[] {
  const items: Item1043[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 812) % 997 });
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

export function Component1043({ id, depth, className, onSelect, label = 'Component 1043', initialMode = Mode1043.Compact }: Component1043Props) {
  const [mode, setMode] = useState<Mode1043>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1043(812, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1043.Compact ? Mode1043.Expanded : Mode1043.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1043.Hidden) return null;

  return (
    <section className={classNames('component-1043', className, mode === Mode1043.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1043.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3130 id={id + '-3130'} depth={depth + 1} onSelect={onSelect} />
        <Component3131 id={id + '-3131'} depth={depth + 1} onSelect={onSelect} />
        <Component3132 id={id + '-3132'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
