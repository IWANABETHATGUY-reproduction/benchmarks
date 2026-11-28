import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component904 } from '../c9/c904';
import { Component905 } from '../c9/c905';
import { Component906 } from '../c9/c906';

interface Item301<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode301 { Compact, Expanded, Hidden }

export interface Component301Props extends BaseProps {
  label?: string;
  initialMode?: Mode301;
  children?: ReactNode;
}

function computeItems301(seed: number, size: number): Item301[] {
  const items: Item301[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 715) % 997 });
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

export function Component301({ id, depth, className, onSelect, label = 'Component 301', initialMode = Mode301.Compact }: Component301Props) {
  const [mode, setMode] = useState<Mode301>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems301(715, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode301.Compact ? Mode301.Expanded : Mode301.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode301.Hidden) return null;

  return (
    <section className={classNames('component-301', className, mode === Mode301.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode301.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component904 id={id + '-904'} depth={depth + 1} onSelect={onSelect} />
        <Component905 id={id + '-905'} depth={depth + 1} onSelect={onSelect} />
        <Component906 id={id + '-906'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
