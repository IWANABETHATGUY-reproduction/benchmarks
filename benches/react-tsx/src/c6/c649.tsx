import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1948 } from '../c19/c1948';
import { Component1949 } from '../c19/c1949';
import { Component1950 } from '../c19/c1950';

interface Item649<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode649 { Compact, Expanded, Hidden }

export interface Component649Props extends BaseProps {
  label?: string;
  initialMode?: Mode649;
  children?: ReactNode;
}

function computeItems649(seed: number, size: number): Item649[] {
  const items: Item649[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 395) % 997 });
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

export function Component649({ id, depth, className, onSelect, label = 'Component 649', initialMode = Mode649.Compact }: Component649Props) {
  const [mode, setMode] = useState<Mode649>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems649(395, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode649.Compact ? Mode649.Expanded : Mode649.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode649.Hidden) return null;

  return (
    <section className={classNames('component-649', className, mode === Mode649.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode649.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1948 id={id + '-1948'} depth={depth + 1} onSelect={onSelect} />
        <Component1949 id={id + '-1949'} depth={depth + 1} onSelect={onSelect} />
        <Component1950 id={id + '-1950'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
