import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1075 } from '../c10/c1075';
import { Component1076 } from '../c10/c1076';
import { Component1077 } from '../c10/c1077';

interface Item358<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode358 { Compact, Expanded, Hidden }

export interface Component358Props extends BaseProps {
  label?: string;
  initialMode?: Mode358;
  children?: ReactNode;
}

function computeItems358(seed: number, size: number): Item358[] {
  const items: Item358[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 424) % 997 });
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

export function Component358({ id, depth, className, onSelect, label = 'Component 358', initialMode = Mode358.Compact }: Component358Props) {
  const [mode, setMode] = useState<Mode358>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems358(424, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode358.Compact ? Mode358.Expanded : Mode358.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode358.Hidden) return null;

  return (
    <section className={classNames('component-358', className, mode === Mode358.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode358.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1075 id={id + '-1075'} depth={depth + 1} onSelect={onSelect} />
        <Component1076 id={id + '-1076'} depth={depth + 1} onSelect={onSelect} />
        <Component1077 id={id + '-1077'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
