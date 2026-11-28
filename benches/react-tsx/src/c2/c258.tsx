import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component775 } from '../c7/c775';
import { Component776 } from '../c7/c776';
import { Component777 } from '../c7/c777';

interface Item258<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode258 { Compact, Expanded, Hidden }

export interface Component258Props extends BaseProps {
  label?: string;
  initialMode?: Mode258;
  children?: ReactNode;
}

function computeItems258(seed: number, size: number): Item258[] {
  const items: Item258[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 802) % 997 });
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

export function Component258({ id, depth, className, onSelect, label = 'Component 258', initialMode = Mode258.Compact }: Component258Props) {
  const [mode, setMode] = useState<Mode258>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems258(802, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode258.Compact ? Mode258.Expanded : Mode258.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode258.Hidden) return null;

  return (
    <section className={classNames('component-258', className, mode === Mode258.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode258.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component775 id={id + '-775'} depth={depth + 1} onSelect={onSelect} />
        <Component776 id={id + '-776'} depth={depth + 1} onSelect={onSelect} />
        <Component777 id={id + '-777'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
